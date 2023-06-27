<script setup lang="ts">
import {computed, ref} from 'vue';
const active = ref(0);
const inactiveColor = computed(() => {
    return '#cccccc';
});

const handleBeforeChange = () => {
    return true;
};
</script>

<template>
    <RouterView />
    <footer>
        <van-tabbar
            v-model="active"
            route
            :inactive-color="inactiveColor"
            :before-change="handleBeforeChange"
        >
            <van-tabbar-item
                replace
                to="/"
                icon="home-o"
            >
                领用
            </van-tabbar-item>
            <van-tabbar-item
                replace
                url="https://www.baidu.com"
                icon="setting-o"
            >
                归还
            </van-tabbar-item>
        </van-tabbar>
    </footer>
</template>

<style scoped lang="less"></style>
