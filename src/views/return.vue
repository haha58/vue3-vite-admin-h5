<template>
    <div class="return">
        <h3>Hello</h3>
        <h3>欢迎使用物品借用~</h3>
        <div class="container">
            <h3 class="title">长期物品</h3>
            <div class="box">
                <goods-item
                    v-for="item in goods"
                    :key="item"
                    :count="item.count"
                >
                    <template #name>{{ item.name }}</template>
                </goods-item>
            </div>
        </div>
        <div class="container">
            <h3 class="title">短期物品</h3>
            <div class="box">
                <goods-item
                    v-for="item in goods"
                    :key="item"
                    :count="item.count"
                >
                    <template #name>{{ item.name }}</template>
                </goods-item>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {useUserStore} from '@/store/user';
import {storeToRefs} from 'pinia';
import API from '@/api';
import GoodsItem from '@components/GoodsItem.vue';
import {useGlobalStore} from '@/store/global.ts';

const {goods} = storeToRefs(useGlobalStore());

const requestRes = async () => {
    const res = await API.login('test', 'test');
    console.log(res);
};

const userStore = useUserStore(); // 获取
userStore.updateName('行政服务技术提升'); // 修改

// const { name } = userStore // state可以使用解构获取值， 但是直接解构会让值失去响应式，

const {name} = storeToRefs(userStore); // 而使用 pinia的 storeToRefs 可以在解构的同时，保留其响应式特点

console.log(userStore.fullName); // getters中再运算的值可以直接获取响应式数值
</script>

<style scoped lang="less">
.return {
    width: 100vw;
    height: calc(100vh - var(--van-tabbar-height));
    padding: 20px;
    box-sizing: border-box;
    overflow-y: scroll;

    .container {
        display: flex;
        flex-direction: column;
        padding: 30px 0;
        margin-top: 30px;
        border-radius: 20px;
        background-color: #fff;

        .title {
            padding: 0 45px;
        }

        .box {
            border-radius: 10px;
            display: flex;
            flex-wrap: wrap;
        }
    }
}
</style>
