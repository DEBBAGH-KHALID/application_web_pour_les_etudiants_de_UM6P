import { createRouter, createWebHistory } from "vue-router";
import { authReady, useAuth } from "../composables/useAuth";
import LoginView from "../views/LoginView.vue";
import VerifyView from "../views/VerifyView.vue";
import EventsView from "../views/EventsView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: EventsView },
    { path: "/login", component: LoginView },
    { path: "/verification", component: VerifyView },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

// Protection des pages : connexion puis e-mail vérifié
router.beforeEach(async (to) => {
  await authReady;
  const { user } = useAuth();
  const target = !user.value ? "/login" : "/";
  if (to.path !== target) return target;
});

export default router;
