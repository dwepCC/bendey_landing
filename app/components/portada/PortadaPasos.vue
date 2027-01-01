<script setup>
const { copy } = useCountry()
const pasos = computed(() => [
  ['Regístrate con tu RUC', copy.value.stepRegister],
  ['Configura tu empresa', copy.value.stepConfigure],
  ['Emite y vende desde el primer día', copy.value.stepIssue],
])
</script>

<template>
  <section id="como-empiezo" class="pt-seccion pasos">
    <div class="pt-ancho">
      <h2 class="pt-h2">¿Cómo empiezo?</h2>
      <p class="pt-bajada">Sin instalaciones, sin equipos de IT. Solo tu RUC y tu correo.</p>
      <ol>
        <li v-for="([titulo, texto], i) in pasos" :key="titulo">
          <span aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ titulo }}</h3>
          <p>{{ texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.pasos { background: #fff; }
ol { list-style: none; margin: 44px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px 48px; }
li { position: relative; }
li:not(:last-child)::after { content: ''; position: absolute; top: 46px; left: 104px; right: -32px; border-top: 4px dotted #b9cde3; }
span { display: grid; place-items: center; width: 88px; height: 88px; border-radius: 50%; background: var(--marca); color: #ffd25a; font-family: var(--letrero); font-size: 46px; line-height: 1; }
h3 { margin: 20px 0 8px; font-family: var(--titular); font-weight: 700; font-size: 24px; line-height: 1.15; }
p { margin: 0; }
.pt-bajada { margin-top: 14px; }
@media (max-width: 860px) {
  ol { grid-template-columns: minmax(0, 1fr); gap: 30px; }
  li { padding-left: 84px; }
  li:not(:last-child)::after { top: 76px; bottom: -22px; left: 29px; right: auto; border-top: 0; border-left: 4px dotted #b9cde3; }
  span { position: absolute; left: 0; top: 0; width: 62px; height: 62px; font-size: 34px; }
  h3 { margin-top: 0; }
}
</style>
