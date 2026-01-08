import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layouts/MainLayout.vue";

const routes = [
  // main layout routes
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", component: () => import("../views/main/Home.vue") },
      { path: "about", component: () => import("../views/main/About.vue") },
      { path: "help", component: () => import("../views/main/Help.vue") },
    ],
  },
  // auth routes
  {
    path: "/auth/",
    children: [
      { path: "signup", component: () => import("../views/auth/Signup.vue") },
      { path: "login", component: () => import("../views/auth/Login.vue") },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
