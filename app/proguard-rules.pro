# ProGuard / R8 rules for Un Respiro
-keepattributes *Annotation*
-keepclassmembers class * {
    @androidx.room.ColumnInfo <fields>;
    @androidx.room.PrimaryKey <fields>;
}
-keep class com.unrespiro.app.data.local.seed.** { *; }
-keepclassmembers class com.unrespiro.app.data.local.seed.** { *; }
