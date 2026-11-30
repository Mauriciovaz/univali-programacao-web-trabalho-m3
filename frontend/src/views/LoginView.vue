<script setup>
import { ref } from 'vue';
import { Notify } from 'notiflix/build/notiflix-notify-aio';
import { api } from '@/services/api';
// import { useRouter } from 'vue-router';
import axios from 'axios';

// const router = useRouter();

const emailRef = ref();
const senhaRef = ref();

async function fnEntrar() {
    try {
        const regexEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*$/;
        if (!emailRef.value.value || !senhaRef.value.value) {
            Notify.failure('Preencha todos os campos');
        } else if (regexEmail.test(emailRef.value.value) === false) {
            Notify.failure('E-mail incorreto');
        } else {
            const { data, status } = await api.post('auth/login', {
                email: emailRef.value.value,
                senha: senhaRef.value.value
            });

            if (status === 200) {
                localStorage.setItem('@vendas', JSON.stringify(data));
                window.location.href = '/vendas';
                Notify.success('Login realizado com sucesso');
            }
        }
    } catch (err) {
        if (axios.isAxiosError(err) && err.response?.data.erro) {
            if (err.response?.status !== 401 && err.response?.status !== 403) {
                Notify.failure(err.response?.data.erro ?? 'Não foi possível realizar login');
            }
        }
    }
}
</script>

<template>
    <main class="login">
        <section class="login__card">
            <header class="login__header">
                <div class="login__logo" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M3 3h2l2.4 12.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 7H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                    </svg>
                </div>
                <h1 class="login__title">Acesso às Vendas</h1>
                <p class="login__subtitle">Entre com seu e-mail e senha para continuar</p>
            </header>

            <form class="login__form" autocomplete="off" @submit="(e) => { e.preventDefault(); fnEntrar() }">
                <div class="campo">
                    <label for="email">E-mail</label>
                    <input id="email" type="email" autocomplete="off" placeholder="seuemail@exemplo.com"
                        ref="emailRef" />
                </div>

                <div class="campo">
                    <label for="senha">Senha</label>
                    <input id="senha" type="password" autocomplete="new-password" placeholder="••••••••"
                        ref="senhaRef" maxlength="20"/>
                </div>

                <button type="submit" class="login__botao" @click="() => fnEntrar()">Entrar</button>
            </form>
        </section>
    </main>
</template>

<style scoped lang="scss">
$primary: #2563eb;
$primary100: #1d4ed8;
$text: #1f2937;
$text100: #6b7280;
$border: #d1d5db;
$radius: 10px;

.login {
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0e7ff 100%);

    &__card {
        width: 100%;
        max-width: 400px;
        padding: 2.5rem 2rem;
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 20px 40px -12px rgba(30, 64, 175, 0.25);
    }

    &__header {
        text-align: center;
        margin-bottom: 2rem;
    }

    &__logo {
        width: 56px;
        height: 56px;
        margin: 0 auto 1rem;
        display: grid;
        place-items: center;
        border-radius: 14px;
        background: $primary;
        color: #fff;

        svg {
            width: 28px;
            height: 28px;
        }
    }

    &__title {
        margin: 0;
        font-size: 1.5rem;
        font-weight: 700;
        color: $text;
    }

    &__subtitle {
        margin: 0.4rem 0 0;
        font-size: 0.9rem;
        color: $text100;
    }

    &__form {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
    }

    &__botao {
        width: 100%;
        padding: 0.85rem;
        border: none;
        border-radius: $radius;
        background: $primary;
        color: #fff;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s, transform 0.1s;

        &:hover {
            background: $primary100;
        }

        &:active {
            transform: scale(0.98);
        }
    }
}

.campo {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    label {
        font-size: 0.875rem;
        font-weight: 600;
        color: $text;
    }

    input {
        width: 100%;
        padding: 0.75rem 0.9rem;
        border: 1px solid $border;
        border-radius: $radius;
        font-size: 0.95rem;
        color: $text;
        background: #f9fafb;
        transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;

        &::placeholder {
            color: #9ca3af;
        }

        &:focus {
            outline: none;
            border-color: $primary;
            background: #fff;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
        }
    }
}
</style>
