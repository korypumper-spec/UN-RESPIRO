package com.unrespiro.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import com.unrespiro.app.domain.model.ThemeMode
import com.unrespiro.app.domain.model.UserPreferences

val LocalReduceAnimations = staticCompositionLocalOf { false }
val LocalHighContrast = staticCompositionLocalOf { false }

private val LightColorScheme = lightColorScheme(
    primary = SagePrimaryLight,
    onPrimary = SageOnPrimaryLight,
    primaryContainer = SageContainerLight,
    onPrimaryContainer = SageOnContainerLight,
    secondary = SandSecondaryLight,
    secondaryContainer = SandContainerLight,
    background = WarmBackgroundLight,
    onBackground = InkOnLight,
    surface = WarmSurfaceLight,
    onSurface = InkOnLight,
    surfaceVariant = WarmSurfaceVariantLight,
    onSurfaceVariant = InkMutedLight,
    outline = OutlineLight,
    error = SupportUrgentLight,
    errorContainer = SupportUrgentContainerLight
)

private val DarkColorScheme = darkColorScheme(
    primary = SagePrimaryDark,
    onPrimary = SageOnPrimaryDark,
    primaryContainer = SageContainerDark,
    onPrimaryContainer = SageOnContainerDark,
    background = NightBackgroundDark,
    onBackground = InkOnDark,
    surface = NightSurfaceDark,
    onSurface = InkOnDark,
    surfaceVariant = NightSurfaceVariantDark,
    onSurfaceVariant = InkMutedDark,
    outline = OutlineDark,
    error = SupportUrgentDark,
    errorContainer = SupportUrgentContainerDark
)

private val HighContrastLightScheme = LightColorScheme.copy(
    background = Color(0xFFFFFFFF),
    surface = Color(0xFFFFFFFF),
    onBackground = Color(0xFF000000),
    onSurface = Color(0xFF000000),
    onSurfaceVariant = Color(0xFF222222),
    outline = Color(0xFF333333)
)

private val HighContrastDarkScheme = DarkColorScheme.copy(
    background = Color(0xFF000000),
    surface = Color(0xFF0E100F),
    onBackground = Color(0xFFFFFFFF),
    onSurface = Color(0xFFFFFFFF),
    onSurfaceVariant = Color(0xFFE5E7EB),
    outline = Color(0xFFBDBDBD)
)

@Composable
fun UnRespiroTheme(
    preferences: UserPreferences,
    content: @Composable () -> Unit
) {
    val isDark = when (preferences.themeMode) {
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
    }

    val colorScheme = when {
        isDark && preferences.highContrast -> HighContrastDarkScheme
        isDark -> DarkColorScheme
        preferences.highContrast -> HighContrastLightScheme
        else -> LightColorScheme
    }

    val typography = buildUnRespiroTypography(preferences.fontScale.scale)

    CompositionLocalProvider(
        LocalReduceAnimations provides preferences.reduceAnimations,
        LocalHighContrast provides preferences.highContrast
    ) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = typography,
            content = content
        )
    }
}
