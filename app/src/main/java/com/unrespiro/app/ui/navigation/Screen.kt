package com.unrespiro.app.ui.navigation

sealed class Screen(val route: String) {
    data object Splash : Screen("splash")
    data object Welcome : Screen("welcome")
    data object Home : Screen("home")
    data object Category : Screen("category/{categoryId}?quoteId={quoteId}") {
        fun createRoute(categoryId: String, quoteId: String? = null): String {
            return if (quoteId != null) {
                "category/$categoryId?quoteId=$quoteId"
            } else {
                "category/$categoryId"
            }
        }
    }
    data object Favorites : Screen("favorites")
    data object History : Screen("history")
    data object EmotionalHelp : Screen("emotional_help")
    data object Settings : Screen("settings")
}
