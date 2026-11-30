package com.unrespiro.app

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onAllNodesWithText
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class UnRespiroUiTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun welcomeToHomeNavigationAndHelpAccessWorkEndToEnd() {
        composeRule.waitUntil(timeoutMillis = 5_000) {
            composeRule.onAllNodesWithText("Comenzar").fetchSemanticsNodes().isNotEmpty()
        }
        composeRule.onNodeWithText("Un Respiro").assertIsDisplayed()
        composeRule.onNodeWithText("Comenzar").performClick()

        // Verify all 8 emotional categories appear on Home
        val categories = listOf(
            "Tristeza",
            "Depresión",
            "Melancolía",
            "Amor",
            "Soledad",
            "Agradecimiento",
            "Ansiedad",
            "Alegría"
        )
        categories.forEach { name ->
            composeRule.onNodeWithText(name).performScrollTo().assertIsDisplayed()
        }

        // Open Depresión and verify "Necesito apoyo" is visible
        composeRule.onNodeWithText("Depresión").performScrollTo().performClick()
        composeRule.onNodeWithText("Otra frase").assertIsDisplayed()
        composeRule.onNodeWithText("Guardar en favoritos").assertIsDisplayed()
        composeRule.onNodeWithText("Necesito apoyo").assertIsDisplayed().performClick()

        // Emotional help screen displays Línea de la Vida 800 911 2000
        composeRule.onNodeWithText("Ayuda emocional").assertIsDisplayed()
        composeRule.onNodeWithText("800 911 2000").assertIsDisplayed()
        composeRule.onNodeWithContentDescription("Volver").performClick()

        // Return from Category to Home and test Settings dark mode toggle
        composeRule.onNodeWithText("Volver").performClick()
        composeRule.onNodeWithContentDescription("Configuración").performClick()
        composeRule.onNodeWithText("Oscuro").performClick()
        composeRule.onNodeWithText("Grande").performClick()
    }
}
