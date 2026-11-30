package com.unrespiro.app.domain.model

data class Category(
    val id: String,
    val name: String,
    val description: String,
    val theme: String
) {
    val requiresSupportAccess: Boolean
        get() = id in setOf("tristeza", "depresion_alegre", "soledad", "ansiedad")
}

data class Quote(
    val id: String,
    val categoryId: String,
    val text: String,
    val backgroundId: String,
    val tags: String
)

data class FavoriteQuote(
    val favoriteId: Long,
    val quote: Quote,
    val categoryName: String,
    val createdAt: Long
)

data class HistoryEntry(
    val historyId: Long,
    val quote: Quote,
    val categoryName: String,
    val viewedAt: Long
)

enum class ThemeMode {
    SYSTEM,
    LIGHT,
    DARK
}

enum class FontScaleOption(val scale: Float, val label: String) {
    SMALL(0.90f, "Pequeña"),
    NORMAL(1.00f, "Normal"),
    LARGE(1.18f, "Grande"),
    EXTRA_LARGE(1.34f, "Muy grande")
}

data class UserPreferences(
    val themeMode: ThemeMode = ThemeMode.SYSTEM,
    val fontScale: FontScaleOption = FontScaleOption.NORMAL,
    val reduceAnimations: Boolean = false,
    val highContrast: Boolean = false
)
