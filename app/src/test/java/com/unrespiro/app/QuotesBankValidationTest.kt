package com.unrespiro.app

import com.unrespiro.app.data.local.seed.QuotesBankAssetLoader
import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.Quote
import com.unrespiro.app.domain.validation.QuotesBankValidator
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class QuotesBankValidationTest {

    private fun loadQuotesBankRaw(): String {
        val candidates = listOf(
            File("src/main/assets/quotes_bank.json"),
            File("app/src/main/assets/quotes_bank.json")
        )
        val file = candidates.firstOrNull { it.exists() }
            ?: error("No se encontró quotes_bank.json en src/main/assets/")
        return file.readText(Charsets.UTF_8)
    }

    @Test
    fun quotesBankContainsExact8CategoriesAnd1600UniqueValidatedQuotes() {
        val seed = QuotesBankAssetLoader.parseJson(loadQuotesBankRaw())
        val categories = seed.categories.map { Category(it.id, it.name, it.description, it.theme) }
        val quotes = seed.quotes.map { Quote(it.id, it.categoryId, it.text, it.backgroundId, it.tags) }

        val report = QuotesBankValidator.validate(categories, quotes)
        assertTrue("Errores de validación: ${report.errors}", report.isValid)
        assertEquals(8, categories.size)
        assertEquals(1600, quotes.size)

        val expectedNames = setOf(
            "Tristeza",
            "Depresión",
            "Melancolía",
            "Amor",
            "Soledad",
            "Agradecimiento",
            "Ansiedad",
            "Alegría"
        )
        assertEquals(expectedNames, categories.map { it.name }.toSet())
    }

    @Test
    fun quotesContainNoProhibitedOrHarmfulExpressions() {
        val seed = QuotesBankAssetLoader.parseJson(loadQuotesBankRaw())
        val prohibited = listOf(
            "échale ganas",
            "todo está en tu mente",
            "solo piensa positivo",
            "cálmate",
            "no pienses en eso",
            "todo está en tu cabeza"
        )
        seed.quotes.forEach { quote ->
            val lower = quote.text.lowercase()
            prohibited.forEach { phrase ->
                assertFalse(
                    "Frase ${quote.id} contiene expresión prohibida '$phrase': ${quote.text}",
                    lower.contains(phrase)
                )
            }
        }
    }
}
