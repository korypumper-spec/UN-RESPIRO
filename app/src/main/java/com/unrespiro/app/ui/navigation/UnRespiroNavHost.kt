package com.unrespiro.app.ui.navigation

import androidx.compose.runtime.Composable
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavHostController
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.unrespiro.app.AppContainer
import com.unrespiro.app.ui.screens.category.CategoryScreen
import com.unrespiro.app.ui.screens.category.CategoryViewModel
import com.unrespiro.app.ui.screens.favorites.FavoritesScreen
import com.unrespiro.app.ui.screens.favorites.FavoritesViewModel
import com.unrespiro.app.ui.screens.help.EmotionalHelpScreen
import com.unrespiro.app.ui.screens.history.HistoryScreen
import com.unrespiro.app.ui.screens.history.HistoryViewModel
import com.unrespiro.app.ui.screens.home.HomeScreen
import com.unrespiro.app.ui.screens.home.HomeViewModel
import com.unrespiro.app.ui.screens.settings.SettingsScreen
import com.unrespiro.app.ui.screens.settings.SettingsViewModel
import com.unrespiro.app.ui.screens.splash.SplashScreen
import com.unrespiro.app.ui.screens.welcome.WelcomeScreen

@Composable
fun UnRespiroNavHost(
    container: AppContainer,
    navController: NavHostController = rememberNavController(),
    startDestination: String = Screen.Splash.route
) {
    NavHost(
        navController = navController,
        startDestination = startDestination
    ) {
        composable(Screen.Splash.route) {
            SplashScreen(
                repository = container.repository,
                onReady = {
                    navController.navigate(Screen.Welcome.route) {
                        popUpTo(Screen.Splash.route) { inclusive = true }
                    }
                }
            )
        }

        composable(Screen.Welcome.route) {
            WelcomeScreen(
                onStartClick = {
                    navController.navigate(Screen.Home.route) {
                        popUpTo(Screen.Welcome.route) { inclusive = true }
                    }
                }
            )
        }

        composable(Screen.Home.route) {
            val vm: HomeViewModel = viewModel(
                factory = HomeViewModel.factory(container.repository)
            )
            HomeScreen(
                viewModel = vm,
                onCategoryClick = { categoryId ->
                    navController.navigate(Screen.Category.createRoute(categoryId))
                },
                onFavoritesClick = { navController.navigate(Screen.Favorites.route) },
                onHistoryClick = { navController.navigate(Screen.History.route) },
                onHelpClick = { navController.navigate(Screen.EmotionalHelp.route) },
                onSettingsClick = { navController.navigate(Screen.Settings.route) }
            )
        }

        composable(
            route = Screen.Category.route,
            arguments = listOf(
                navArgument("categoryId") { type = NavType.StringType },
                navArgument("quoteId") {
                    type = NavType.StringType
                    nullable = true
                    defaultValue = null
                }
            )
        ) { backStackEntry ->
            val categoryId = backStackEntry.arguments?.getString("categoryId") ?: "tristeza"
            val quoteId = backStackEntry.arguments?.getString("quoteId")
            val vm: CategoryViewModel = viewModel(
                key = "$categoryId:${quoteId ?: "random"}",
                factory = CategoryViewModel.factory(container.repository, categoryId, quoteId)
            )
            CategoryScreen(
                viewModel = vm,
                onBackClick = { navController.popBackStack() },
                onNeedSupportClick = { navController.navigate(Screen.EmotionalHelp.route) }
            )
        }

        composable(Screen.Favorites.route) {
            val vm: FavoritesViewModel = viewModel(
                factory = FavoritesViewModel.factory(container.repository)
            )
            FavoritesScreen(
                viewModel = vm,
                onBackClick = { navController.popBackStack() },
                onOpenQuote = { catId, qId ->
                    navController.navigate(Screen.Category.createRoute(catId, qId))
                }
            )
        }

        composable(Screen.History.route) {
            val vm: HistoryViewModel = viewModel(
                factory = HistoryViewModel.factory(container.repository)
            )
            HistoryScreen(
                viewModel = vm,
                onBackClick = { navController.popBackStack() },
                onOpenQuote = { catId, qId ->
                    navController.navigate(Screen.Category.createRoute(catId, qId))
                }
            )
        }

        composable(Screen.EmotionalHelp.route) {
            EmotionalHelpScreen(
                onBackClick = { navController.popBackStack() }
            )
        }

        composable(Screen.Settings.route) {
            val vm: SettingsViewModel = viewModel(
                factory = SettingsViewModel.factory(
                    container.preferencesRepository,
                    container.repository
                )
            )
            SettingsScreen(
                viewModel = vm,
                onBackClick = { navController.popBackStack() }
            )
        }
    }
}
