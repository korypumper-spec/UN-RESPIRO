package com.unrespiro.app

import com.unrespiro.app.domain.model.Quote
import com.unrespiro.app.domain.random.CategoryQuoteSessionManager
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertNotNull
import org.junit.Test
import kotlin.random.Random

class CategoryQuoteSessionManagerTest {

    private fun buildQuotes(categoryId: String, count: Int = 200): List<Quote> =
        (1..count).map { idx ->
            Quote(
                id = "${categoryId}_$idx",
                categoryId = categoryId,
                text = "Frase de prueba $idx para $categoryId",
                backgroundId = "${categoryId}_bg",
                tags = "prueba"
            )
        }

    @Test
    fun showsAll200QuotesBeforeRepeatingAndNeverRepeatsImmediately() {
        val manager = CategoryQuoteSessionManager(Random(42))
        val quotes = buildQuotes("tristeza", 200)

        val firstCycleIds = mutableSetOf<String>()
        var previousId: String? = null

        repeat(200) {
            val q = manager.nextQuote("tristeza", quotes)
            assertNotNull(q)
            assertNotEquals("Repetición inmediata detectada", previousId, q!!.id)
            firstCycleIds.add(q.id)
            previousId = q.id
        }

        assertEquals(200, firstCycleIds.size)

        // Cycle resets cleanly after 200 and still avoids immediate repetition
        val firstOfSecondCycle = manager.nextQuote("tristeza", quotes)
        assertNotNull(firstOfSecondCycle)
        assertNotEquals(previousId, firstOfSecondCycle!!.id)
    }

    @Test
    fun maintainsIndependentDecksPerCategory() {
        val manager = CategoryQuoteSessionManager(Random(7))
        val sadness = buildQuotes("tristeza", 200)
        val anxiety = buildQuotes("ansiedad", 200)

        val q1 = manager.nextQuote("tristeza", sadness)
        val q2 = manager.nextQuote("ansiedad", anxiety)

        assertEquals("tristeza", q1?.categoryId)
        assertEquals("ansiedad", q2?.categoryId)
    }
}
