<script setup>
import { user, logout } from '@/services/auth';
import { onMounted, ref } from 'vue';
import axios from 'axios';
import { Notify } from 'notiflix';
import { api } from '@/services/api';
import { converterData, converterValor } from '../utils/converter.js';
import { useRouter } from 'vue-router';

const router = useRouter();

const vendas = ref([]);

onMounted(async () => {
    try {
        if (!user) {
            Notify.failure('Não foi possível encontrar o usuário');
        } else {
            const { data, status } = await api.get('vendas');

            if (status === 200) {
                vendas.value.push(...data);
            }
        }
    } catch (err) {
        if (axios.isAxiosError(err) && err.response?.data.erro) {
            if (err.response?.status !== 401 && err.response?.status !== 403) {
                Notify.failure(err.response?.data.erro ?? 'Não foi possível carregar os dados');
            }
        }
    }
});
</script>
<template>
    <main class="vendas">
        <section class="vendas__container">
            <header class="vendas__header">
                <div>
                    <h1 class="vendas__title">Olá {{ user.usuario.nome ?? '' }}</h1>
                    <p class="vendas__subtitle">Listagem de vendas registradas</p>
                </div>

                <button type="button" class="vendas__logout" @click="() => logout()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                        stroke-linejoin="round" aria-hidden="true">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sair
                </button>
            </header>

            <div class="vendas__card">
                <div class="tabela__wrapper">
                    <table class="tabela">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Cliente</th>
                                <th>Data</th>
                                <th v-if="user.papel === 'admin'">Vendedor</th>
                                <th class="tabela__valor">Valor</th>
                                <th v-if="user.papel === 'admin'">Opções</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="venda in vendas" :key="venda.id">
                                <td>{{ venda.id ?? '' }}</td>
                                <td>{{ venda.cliente ?? '' }}</td>
                                <td>{{ venda.data ? converterData(venda.data) : '' }}</td>
                                <td v-if="user.papel === 'admin'">{{ venda.vendedor.nome ?? '' }}</td>
                                <td class="tabela__valor">{{ venda.valor ? converterValor(venda.valor) : '' }}</td>
                                <td class="tabela__link" v-if="user.papel === 'admin'"
                                    @click="() => router.push(`vendas/${venda.id}`)">Detalhes da venda</td>
                            </tr>
                            <tr class="tabela__vazio" v-if="vendas.length === 0 || !vendas">
                                <td colspan="5">Nenhuma venda encontrada</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    </main>
</template>

<style scoped lang="scss">
$primary: #2563eb;
$primary100: #1d4ed8;
$danger: #dc2626;
$danger100: #b91c1c;
$text: #1f2937;
$text100: #6b7280;
$border: #e5e7eb;
$radius: 10px;

.vendas {
    width: 100%;
    min-height: 100vh;
    padding: 2rem 1.5rem;
    background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0e7ff 100%);

    &__container {
        max-width: 1000px;
        margin: 0 auto;
    }

    &__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }

    &__title {
        margin: 0;
        font-size: 1.75rem;
        font-weight: 700;
        color: $text;
    }

    &__subtitle {
        margin: 0.25rem 0 0;
        font-size: 0.9rem;
        color: $text100;
    }

    &__logout {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.65rem 1.1rem;
        border: 1px solid $danger;
        border-radius: $radius;
        background: #fff;
        color: $danger;
        font-size: 0.95rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s, color 0.2s, transform 0.1s;

        svg {
            width: 18px;
            height: 18px;
        }

        &:hover {
            background: $danger;
            color: #fff;
        }

        &:active {
            transform: scale(0.98);
        }

        &:focus-visible {
            outline: 3px solid rgba($danger, 0.35);
            outline-offset: 2px;
        }
    }

    &__card {
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 20px 40px -12px rgba(30, 64, 175, 0.25);
        overflow: hidden;
    }
}

.tabela {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.95rem;
    color: $text;

    &__wrapper {
        overflow-x: auto;
    }

    th,
    td {
        padding: 0.9rem 1.25rem;
        text-align: left;
        white-space: nowrap;
    }

    thead th {
        background: #f9fafb;
        border-bottom: 1px solid $border;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: $text100;
    }

    tbody tr {
        border-bottom: 1px solid $border;
        transition: background 0.15s;

        &:last-child {
            border-bottom: none;
        }

        &:hover {
            background: #f5f8ff;
        }
    }

    &__valor {
        text-align: right !important;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
    }

    &__link {
        font-weight: 600;
        color: $primary;
        cursor: pointer;
    }

    &__vazio td {
        padding: 2.5rem 1.25rem;
        text-align: center;
        color: $text100;
    }

    &__vazio:hover {
        background: transparent !important;
    }
}

@media (max-width: 600px) {
    .vendas__header {
        flex-direction: column;
        align-items: flex-start;
    }

    .vendas__logout {
        align-self: flex-end;
    }
}
</style>
