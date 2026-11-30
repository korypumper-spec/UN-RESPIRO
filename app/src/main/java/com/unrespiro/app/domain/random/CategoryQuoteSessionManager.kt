package com.unrespiro.app.domain.random

import com.unrespiro.app.domain.model.Quote
import kotlin.random.Random

/**
 * Independent random quote engine per category.
 * Guarantees:
 * - Never repeats the immediately preceding quote.
 * - Avoids repeating quotes within a cycle until all quotes in the category are shown.
 * - Automatically resets and reshuffles when a cycle finishes.
 */
class CategoryQuoteSessionManager(
    private val random: Random = Random.Default
) {
    private class CategoryDeck(
        var remaining: MutableList<Quote>,
        var lastShownId: String? = null
    )

    private val decks = mutableMapOf<String, CategoryDeck>()

    @Synchronized
    fun nextQuote(categoryId: String, allCategoryQuotes: List<Quote>): Quote? {
        if (allCategoryQuotes.isEmpty()) return null

        val deck = decks.getOrPut(categoryId) {
            CategoryDeck(remaining = allCategoryQuotes.shuffled(random).toMutableList())
        }

        if (deck.remaining.isEmpty()) {
            deck.remaining = allCategoryQuotes.shuffled(random).toMutableList()
            if (deck.remaining.size > 1 && deck.remaining.first().id == deck.lastShownId) {
                val swapIndex = 1 + random.nextInt(deck.remaining.size - 1)
                val first = deck.remaining[0]
                deck.remaining[0] = deck.remaining[swapIndex]
                deck.remaining[swapIndex] = first
            }
        }

        var nextIndex = 0
        if (deck.remaining.size > 1 && deck.remaining[0].id == deck.lastShownId) {
            nextIndex = 1
        }

        val chosen = deck.remaining.removeAt(nextIndex)
        deck.lastShownId = chosen.id
        return chosen
    }

    @Synchronized
    fun markShown(categoryId: String, quoteId: String, allCategoryQuotes: List<Quote>) {
        val deck = decks.getOrPut(categoryId) {
            CategoryDeck(remaining = allCategoryQuotes.shuffled(random).toMutableList())
        }
        deck.remaining.removeAll { it.id == quoteId }
        deck.lastShownId = quoteId
    }

    @Synchronized
    fun resetCategory(categoryId: String) {
        decks.remove(categoryId)
    }

    @Synchronized
    fun resetAll() {
        decks.clear()
    }
}
