<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseInput from '../components/ui/BaseInput.vue'
import { useUserStore } from '../store/useUserStore.ts'

// only letters allowed
const userNameRegex = /^[a-zA-z]+$/
// only numbers, +, -, (, ) allowed
const phoneRegex = /^[0-9+\-().x\s]+$/

const router = useRouter()
const userStore = useUserStore()
const userName = ref<string>('')
const phone = ref<string>('')
const userNameError = ref<string>('')
const phoneError = ref('')
const registrationError = ref<string>('')

const validateSetError = ():boolean => {
  phoneError.value = ''
  userNameError.value = ''

  if (!userNameRegex.test(userName.value)) {
    userNameError.value = 'Only letters'
  }

  if (!phoneRegex.test(phone.value)) {
    phoneError.value = 'Only numbers and characters'
  }

  return !userNameError.value && !phoneError.value
}
const onSubmit = async (): Promise<void> => {
  const isValid = validateSetError()

  if (isValid) {
    const userId = await userStore.handleLogin({ userName: userName.value, phone: phone.value })

    if (userId) {
      await router.push({ name: 'user', params: { id: userId } })
    } else {
      registrationError.value = 'User not found'
    }
  }
}
</script>
<template>
  <section class="flex">
    <form
      class="flex col login-form"
      @submit.prevent="onSubmit"
    >
      <div class="flex center head">
        <h4>
          description
        </h4>
      </div>
      <div class="flex col body">
        <h4>description</h4>
        <div class="flex col action">
          <base-input
            v-model="userName"
            placeholder="Username"
            :validation="/[a-zA-Z]+/g"
            :error="userNameError"
            @update:model-value="userNameError = ''"
          />
          <base-input
            v-model="phone"
            placeholder="Phone Number"
            :validation="/(?:([+]\\d{1,4})[-.\\s]?)?(?:[(](\\d{1,3})[)][-.\\s]?)?(\\d{1,4})[-.\\s]?(\\d{1,4})[-.\\s]?(\\d{1,9})/g"
            :error="phoneError"
            @update:model-value="phoneError = ''"
          />
          <div class="flex col submit-block">
            <button
              type="submit"
              class="btn btn__primary"
              :disabled="userStore.isLoading"
            >
              <img
                v-show="userStore.isLoading"
                src="../assets/images/loader.gif"
                alt="loader"
                width="24"
                height="24"
                class="loader"
              />
              <span>Register</span>
            </button>
            <span v-show="registrationError" class="registration-error">
              {{ registrationError }}
            </span>
          </div>
        </div>
      </div>
    </form>
  </section>
</template>
<style scoped>
.login-form {
  min-width: 427px;

  .head {
    height: 51px;
    background: var(--main-light);
    border-top-right-radius: 5px;
    border-top-left-radius: 5px;
  }

  .body {
    background: var(--main-extra-light);
    gap: 25px;
    padding-inline: 25px;
    padding-block: 30px;
    border-bottom-right-radius: 5px;
    border-bottom-left-radius: 5px;
  }

  .action {
    gap: 20px;
  }
}

.submit-block {
  position: relative;
  gap: .5rem;
  justify-content: start;

  button {
    position: relative;
  }

  .loader {
    position: absolute;
    top: 20%;
    left: 30%;
  }

  .registration-error {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 12px;
    line-height: 132%;
    background: #ff472e6e;
    color: #ffffffc4;
    padding: .25rem;
    border-radius: 0.5rem;
    max-width: max-content;
  }
}

h4 {
  font-size: 17px;
  font-weight: 400;
  line-height: 21px;
  color: var(--text-color);
}
</style>