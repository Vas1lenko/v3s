<script lang="ts" setup>
import type { CSSProperties } from 'vue'

import Logo from "./Logo.vue";
import Field from "./Field.vue";
import Icon from "./Icon.vue";

const fieldStyles: CSSProperties = {
  width: "372px",
  border: "0px",
  backgroundColor: "#F5F5F5",
};

defineEmits<{
  (event: "createAccount"): void;
  (event: "login"): void;
  (event: "logout"): void;
}>();
</script>

<template>
  <header class="header">
    <Logo color="black" />

    <div class="search">
      <Field placeholder="Search" :style="fieldStyles">
        <template #icon-left>
          <Icon variant="search" />
        </template>
      </Field>
    </div>

    <div class="icons">
      <Icon variant="favorites" />
      <Icon variant="cart" />
    </div>

    <Icon variant="burger" class="burger" />
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding: 16px 200px 15px 160px;
  font-family: "Nunito Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  gap: 24px;
}

.search {
  flex: 1;
  display: flex;
  justify-content: center;
}

.icons {
  display: flex;
  gap: 24px;
}

.burger {
  display: none;
}

@media (max-width: 600px) {
  .header {
    padding: 16px;
  }

  .search,
  .icons {
    display: none;
  }

  .burger {
    display: flex;
  }
}
</style>