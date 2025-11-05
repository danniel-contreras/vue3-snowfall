<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from "vue";

interface Props {
  quantity?: number;
  speed?: number;
  imageUrl?: string;
  size?: number;
  color?: string;
}

const props = withDefaults(defineProps<Props>(), {
  quantity: 50,
  speed: 1,
  imageUrl: "",
  size: 20,
  color: "#ffffff",
});

interface Snowflake {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
}

const snowflakes = ref<Snowflake[]>([]);
const animationId = ref<number | null>(null);

const createSnowflake = (id: number): Snowflake => {
  const baseSize = props.size;
  return {
    id,
    x: Math.random() * 100,
    y: -10,
    size: baseSize * (0.5 + Math.random() * 0.5),
    speedY: (0.5 + Math.random() * 1.5) * props.speed,
    speedX: (Math.random() - 0.5) * 0.5 * props.speed,
    opacity: 0.5 + Math.random() * 0.5,
  };
};

const initSnowflakes = () => {
  snowflakes.value = Array.from({ length: props.quantity }, (_, i) => ({
    ...createSnowflake(i),
    y: Math.random() * 100,
  }));
};

const animate = () => {
  snowflakes.value = snowflakes.value.map((flake) => {
    let newY = flake.y + flake.speedY * 0.1;
    let newX = flake.x + flake.speedX * 0.1;

    if (newY > 100) {
      return createSnowflake(flake.id);
    }

    if (newX < -5) newX = 105;
    if (newX > 105) newX = -5;

    return {
      ...flake,
      y: newY,
      x: newX,
    };
  });

  animationId.value = requestAnimationFrame(animate);
};

onMounted(() => {
  initSnowflakes();
  animate();
});

watch(
  () => [props.quantity, props.size, props.speed, props.color, props.imageUrl],
  () => {
    cancelAnimationFrame(animationId.value!)
    initSnowflakes()
    animate()
  },
  { deep: true }
)

onUnmounted(() => {
  if (animationId.value !== null) {
    cancelAnimationFrame(animationId.value);
  }
});

const useImage = computed(() => props.imageUrl.trim() !== "");
</script>

<template>
  <div class="snowfall">
    <div
      v-for="flake in snowflakes"
      :key="flake.id"
      class="snowflake"
      :class="{ 'snowflake-image': useImage }"
      :style="{
        left: `${flake.x}%`,
        top: `${flake.y}%`,
        width: `${flake.size}px`,
        height: `${flake.size}px`,
        opacity: flake.opacity,
        backgroundImage: useImage ? `url(${imageUrl})` : 'none',
      }"
    >
      <span
        v-if="!useImage"
        :style="{
          color: color,
          fontSize: `${flake.size}px`,
        }"
      >
        ❄
      </span>
    </div>
  </div>
</template>

<style scoped>
.snowfall {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  z-index: 1000;
}

.snowflake {
  position: absolute;
  color: #fff;
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1em;
}

.snowflake-image {
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.snowflake-image span {
  display: none;
}
</style>
