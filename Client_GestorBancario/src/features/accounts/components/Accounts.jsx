import { useEffect } from "react"
import { useAccountStore } from "../store/useAccountManagmentStore"
import { useEffect as useToastEffect } from "react"
import { showError, showSuccess } from "../../../shared/utils/toast";
import { useState } from "react";
import { CreateAccountModal } from "./CreateAccountModal";


export const Accounts = () => {
    const { fields, loading, error, getFields } = useAccountStore()
    const register = useAccountStore((state) => state.register)
    const fetchAccounts = useAccountStore((state) => state.fetchAccounts)
    const [openCreateModal, setOpenCreateModal] = useState(false)


    useEffect(() => {
        getFields()
    }, [getFields])

    useToastEffect(() => {
        if (error) {
            showError(error)
        }
    }, [error])



    const formatDate = (value) => {
        if (!value) {
            return "Sin modificaciones"
        }

        return new Date(value).toLocaleString("es-GT", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    const formatMoney = (value = 0, currency = "GTQ") => {
        return new Intl.NumberFormat("es-GT", {
            style: "currency",
            currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0)
    }


    const handleCreateAccount = async (formData) => {
        const result = await register(formData);
        if (result.success) {
            showSuccess("Cuenta creada exitosamente");
            await fetchAccounts(undefined, { force: true }); // recargar cuentas
            return true;
        }
    };

    const totalBalance = fields.reduce((acc, account) => acc + (Number(account.saldo) || 0), 0)
    const activeAccounts = fields.filter((account) => account.estado).length

    return (
        <section className="relative min-h-screen overflow-hidden bg-[#ecf2ff] px-4 py-8 md:px-8 md:py-12">
            <div className="pointer-events-none absolute left-[-140px] top-[-110px] h-[320px] w-[320px] rounded-full bg-[#0f4bb4]/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-[-160px] right-[-140px] h-[360px] w-[360px] rounded-full bg-[#f3b844]/20 blur-3xl" />

            <div className="relative mx-auto w-full max-w-6xl space-y-6">
                <header className="overflow-hidden rounded-[30px] border border-[#0f4bb4]/20 bg-[#0f2f66] p-6 shadow-[0_16px_48px_rgba(9,27,58,0.28)] md:p-8">
                    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[#88b8ff]">
                                Centro financiero
                            </p>
                            <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-5xl">
                                Cuentas bancarias en tiempo real
                            </h2>
                            <p className="mt-4 max-w-2xl text-sm text-[#d1e3ff] md:text-base">
                                Visualiza saldos, actividad y estado de todas las cuentas en una sola pantalla.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.2em] text-[#c6ddff]">Total cuentas</p>
                                <p className="mt-2 text-3xl font-semibold text-white">{fields.length}</p>
                            </div>
                            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                                <p className="text-[11px] uppercase tracking-[0.2em] text-[#c6ddff]">Cuentas activas</p>
                                <p className="mt-2 text-3xl font-semibold text-white">{activeAccounts}</p>
                            </div>
                            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur sm:col-span-2">
                                <p className="text-[11px] uppercase tracking-[0.2em] text-[#c6ddff]">Saldo consolidado</p>
                                <p className="mt-2 text-3xl font-semibold text-[#f6c34f]">{formatMoney(totalBalance, "GTQ")}</p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="rounded-[26px] border border-[#d6e2fb] bg-white/90 p-4 shadow-[0_12px_32px_rgba(20,44,91,0.10)] backdrop-blur md:p-6">
                    <div className="flex flex-col gap-4 border-b border-[#e5ecfb] pb-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6c86ae]">Listado operativo</p>
                            <h3 className="mt-1 text-2xl font-bold text-[#163b72]">Cartera de cuentas</h3>
                        </div>

                        <button
                            className="inline-flex items-center justify-center rounded-xl bg-[#0f4bb4] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(15,75,180,0.35)] transition hover:-translate-y-0.5 hover:bg-[#0d3f98]"
                            onClick={() => setOpenCreateModal(true)}
                        >
                            + Nueva cuenta
                        </button>
                    </div>

                    <div className="mt-5 space-y-4">
                        {loading && fields.length === 0 ? (
                            <div className="grid gap-4 md:grid-cols-2">
                                {[1, 2].map((item) => (
                                    <div
                                        key={item}
                                        className="animate-pulse rounded-2xl border border-[#d8e4fb] bg-[#f7faff] p-5"
                                    >
                                        <div className="h-3 w-24 rounded bg-[#d6e2f8]" />
                                        <div className="mt-3 h-7 w-44 rounded bg-[#d6e2f8]" />
                                        <div className="mt-4 h-20 rounded bg-[#e4edfd]" />
                                    </div>
                                ))}
                            </div>
                        ) : null}

                        {!loading && fields.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-[#b9ccec] bg-[#f7faff] px-6 py-12 text-center">
                                <p className="text-lg font-semibold text-[#163b72]">Aun no hay cuentas registradas</p>
                                <p className="mt-2 text-sm text-[#5072a4]">Crea la primera cuenta para comenzar a operar.</p>
                            </div>
                        ) : null}

                        {fields.map((account) => (
                            <article
                                key={`${account.usuarioId || account.userId}-${account.numeroCuenta}`}
                                className="rounded-2xl border border-[#d6e2fb] bg-[#fbfdff] p-5 transition-all duration-200 hover:border-[#a8c0eb] hover:shadow-[0_10px_24px_rgba(20,44,91,0.12)]"
                            >
                                <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6383b1]">
                                            Numero de cuenta
                                        </p>
                                        <h4 className="mt-2 text-2xl font-bold tracking-wide text-[#143971] md:text-3xl">
                                            {account.numeroCuenta}
                                        </h4>
                                        <p className="mt-2 text-sm font-semibold text-[#2d5795]">
                                            {account.tipoCuenta} | {account.moneda}
                                        </p>

                                        <span
                                            className={`mt-4 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${account.estado
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {account.estado ? "Activa" : "Inactiva"}
                                        </span>
                                    </div>

                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div className="rounded-xl border border-[#d8e4fb] bg-white p-4">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6383b1]">
                                                Saldo disponible
                                            </p>
                                            <p className="mt-2 text-2xl font-bold text-[#0f4bb4] md:text-3xl">
                                                {formatMoney(account.saldo, account.moneda || "GTQ")}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-[#d8e4fb] bg-white p-4">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6383b1]">
                                                Usuario ID
                                            </p>
                                            <p className="mt-2 break-all text-sm font-semibold text-[#214476]">
                                                {account.usuarioId || account.userId || "Sin ID"}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-[#d8e4fb] bg-white p-4">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6383b1]">
                                                Fecha creacion
                                            </p>
                                            <p className="mt-2 text-sm font-semibold text-[#214476]">
                                                {formatDate(account.fechaCreacion)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl border border-[#d8e4fb] bg-white p-4">
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6383b1]">
                                                Ultima modificacion
                                            </p>
                                            <p className="mt-2 text-sm font-semibold text-[#214476]">
                                                {formatDate(account.fechaModificacion)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>

            <CreateAccountModal
                isOpen={openCreateModal}
                onClose={() => setOpenCreateModal(false)}
                onCreate={handleCreateAccount}
                loading={loading}
                error={error}
            />
        </section>
    )
}
