<script setup>
import Card from './Card.vue';
import { useCards } from '@/composables/useCards';

const { cards, updateCard } = useCards();

// Update this function to call updateCard
function handleCardUpdate(updateData) {
  updateCard(updateData.id, updateData.field, updateData.value);
}
</script>

<template>
  <section class="cards">
    <h2 class="visually-hidden">Cards</h2>

    <!-- Add @update event listener to each card -->
    <Card v-for="(card, index) in cards" :key="index" :id="index" :title="card.title" :author="card.author"
      :blurb="card.blurb" :attribution="card.attribution" @update="handleCardUpdate" />
  </section>
</template>

<style lang="scss" scoped>
@use '@/styles/utils';

.cards {

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;

  @media print {
    display: grid;
    grid-template-columns: var(--card-width) var(--card-width);
    grid-auto-rows: var(--card-height);
    gap: 0;
  }
}

h2 {
  @extend .visually-hidden;
}
</style>
