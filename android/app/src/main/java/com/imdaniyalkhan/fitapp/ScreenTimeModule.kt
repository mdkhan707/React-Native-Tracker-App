package com.imdaniyalkhan.fitapp

import android.app.AppOpsManager
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.provider.Settings
import android.util.Log
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableNativeArray
import com.facebook.react.bridge.WritableNativeMap

private const val TAG = "ScreenTimeModule"

class ScreenTimeModule(reactContext: ReactApplicationContext)
    : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "ScreenTime"

    @ReactMethod
    fun hasPermission(promise: Promise) {
        Log.d(TAG, "hasPermission() called")
        try {
            val appOps = reactApplicationContext
                .getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager

            val mode = appOps.checkOpNoThrow(
                AppOpsManager.OPSTR_GET_USAGE_STATS,
                android.os.Process.myUid(),
                reactApplicationContext.packageName
            )

            val granted = mode == AppOpsManager.MODE_ALLOWED
            Log.d(TAG, "hasPermission() result: $granted")
            promise.resolve(granted)
        } catch (e: Exception) {
            Log.e(TAG, "hasPermission() error: ${e.message}")
            promise.reject("PERMISSION_ERROR", e.message)
        }
    }

    @ReactMethod
    fun openPermissionSettings(promise: Promise) {
        Log.d(TAG, "openPermissionSettings() called")
        try {
            val intent = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
            intent.flags = Intent.FLAG_ACTIVITY_NEW_TASK
            reactApplicationContext.startActivity(intent)
            Log.d(TAG, "Settings screen opened successfully")
            promise.resolve(true)
        } catch (e: Exception) {
            Log.e(TAG, "openPermissionSettings() error: ${e.message}")
            promise.reject("SETTINGS_ERROR", e.message)
        }
    }

    @ReactMethod
    fun getUsageStats(promise: Promise) {
        Log.d(TAG, "getUsageStats() called")
        try {
            val usageStatsManager = reactApplicationContext
                .getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager

            val endTime = System.currentTimeMillis()
            val startTime = endTime - (24L * 60 * 60 * 1000)
            Log.d(TAG, "Querying usage stats from last 24h")

            val stats = usageStatsManager.queryUsageStats(
                UsageStatsManager.INTERVAL_DAILY,
                startTime,
                endTime
            )

            Log.d(TAG, "Raw stats count from Android: ${stats.size}")

            val packageManager = reactApplicationContext.packageManager

            val appNameMap: Map<String, String> = packageManager
                .getInstalledApplications(0)
                .associate { appInfo ->
                    appInfo.packageName to packageManager.getApplicationLabel(appInfo).toString()
                }

            Log.d(TAG, "Built app name map with ${appNameMap.size} entries")

            val result = WritableNativeArray()

            stats
                .filter { it.totalTimeInForeground > 0 }
                .groupBy { it.packageName }
                .map { (packageName, entries) ->
                    packageName to entries.sumOf { it.totalTimeInForeground }
                }
                .sortedByDescending { it.second }
                .take(10)
                .forEach { (packageName, totalTimeMs) ->
                    val appName = appNameMap[packageName] ?: packageName

                    val mins = totalTimeMs / 60000
                    Log.d(TAG, "  App: $appName | Package: $packageName | Time: ${mins}m")

                    val map = WritableNativeMap()
                    map.putString("packageName", packageName)
                    map.putString("appName", appName)
                    map.putDouble("totalTimeMs", totalTimeMs.toDouble())
                    result.pushMap(map)
                }

            Log.d(TAG, "getUsageStats() done — sending ${result.size()} apps to JS")
            promise.resolve(result)
        } catch (e: Exception) {
            Log.e(TAG, "getUsageStats() error: ${e.message}")
            promise.reject("USAGE_STATS_ERROR", e.message)
        }
    }
}
