import { useForm } from "react-hook-form"
import { Spinner } from "../../../shared/components/layout/Spinner.jsx"

export const CreateAccountModal = ({
	isOpen,
	onClose,
	onCreate,
	loading,
	error,
}) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			usuarioId: "",
			tipoCuenta: "AHORRO",
			saldo: "",
			moneda: "GTQ",
			estado: true,
		},
	})

	if (!isOpen) return null

	const submit = async (values) => {
		const payload = {
			usuarioId: values.usuarioId.trim(),
			tipoCuenta: values.tipoCuenta,
			saldo: Number(values.saldo),
			moneda: values.moneda,
			estado: values.estado,
		}

		const ok = await onCreate(payload)
		if (ok) {
			reset()
			onClose()
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071532]/55 px-3 backdrop-blur-sm sm:px-4">
			<div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[24px] border border-[#d8e4fb] bg-white shadow-[0_20px_60px_rgba(6,19,44,0.35)]">
				<div
					className="sticky top-0 z-10 p-4 text-white sm:p-5"
					style={{
						background:
							"linear-gradient(120deg, #0f2f66 0%, #0f4bb4 55%, #2f6fd6 100%)",
					}}
				>
					<p className="text-[11px] uppercase tracking-[0.24em] text-[#b7d0fa]">Registro bancario</p>
					<h2 className="mt-2 text-xl font-bold sm:text-2xl">Nueva cuenta</h2>
					<p className="mt-1 text-xs opacity-85 sm:text-sm">
						Completa la informacion para registrar una nueva cuenta bancaria
					</p>
				</div>

				<form
					onSubmit={handleSubmit(submit)}
					className="space-y-4 overflow-y-auto p-4 sm:p-6"
				>
					<div>
						<label className="mb-1.5 block text-sm font-semibold text-[#23456f]">
							Usuario ID
						</label>
						<input
							{...register("usuarioId", {
								required: "El usuario ID es obligatorio",
								minLength: {
									value: 8,
									message: "Debe tener al menos 8 caracteres",
								},
							})}
							type="text"
							className="w-full rounded-xl border border-[#c9d9f6] bg-[#f8fbff] px-3 py-2.5 text-[#153665] outline-none transition focus:border-[#0f4bb4] focus:ring-4 focus:ring-[#0f4bb4]/15"
							placeholder="64f1c2a1b8e4cf1a92"
						/>
						{errors.usuarioId && (
							<p className="text-xs text-red-600">{errors.usuarioId.message}</p>
						)}
					</div>

					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div>
							<label className="mb-1.5 block text-sm font-semibold text-[#23456f]">
								Tipo de Cuenta
							</label>
							<select
								{...register("tipoCuenta", {
									required: "El tipo de cuenta es obligatorio",
								})}
								className="w-full rounded-xl border border-[#c9d9f6] bg-[#f8fbff] px-3 py-2.5 text-[#153665] outline-none transition focus:border-[#0f4bb4] focus:ring-4 focus:ring-[#0f4bb4]/15"
							>
								<option value="AHORRO">AHORRO</option>
								<option value="MONETARIA">MONETARIA</option>
							</select>
							{errors.tipoCuenta && (
								<p className="text-xs text-red-600">{errors.tipoCuenta.message}</p>
							)}
						</div>

						<div>
							<label className="mb-1.5 block text-sm font-semibold text-[#23456f]">
								Moneda
							</label>
							<select
								{...register("moneda", {
									required: "La moneda es obligatoria",
								})}
								className="w-full rounded-xl border border-[#c9d9f6] bg-[#f8fbff] px-3 py-2.5 text-[#153665] outline-none transition focus:border-[#0f4bb4] focus:ring-4 focus:ring-[#0f4bb4]/15"
							>
								<option value="GTQ">GTQ</option>
								<option value="USD">USD</option>
							</select>
							{errors.moneda && (
								<p className="text-xs text-red-600">{errors.moneda.message}</p>
							)}
						</div>
					</div>

					<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div>
							<label className="mb-1.5 block text-sm font-semibold text-[#23456f]">
								Saldo Inicial
							</label>
							<input
								{...register("saldo", {
									required: "El saldo es obligatorio",
									validate: (value) =>
										Number(value) >= 0 || "El saldo no puede ser negativo",
								})}
								type="number"
								min="0"
								step="0.01"
								className="w-full rounded-xl border border-[#c9d9f6] bg-[#f8fbff] px-3 py-2.5 text-[#153665] outline-none transition focus:border-[#0f4bb4] focus:ring-4 focus:ring-[#0f4bb4]/15"
								placeholder="1000.00"
							/>
							{errors.saldo && (
								<p className="text-xs text-red-600">{errors.saldo.message}</p>
							)}
						</div>

						
					</div>

					{error && <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-sm text-red-700">{error}</p>}

					<div className="flex flex-col-reverse gap-3 border-t border-[#e6eefb] pt-4 sm:flex-row sm:justify-end">
						<button
							type="button"
							onClick={onClose}
							className="w-full rounded-xl border border-[#d3e1fa] bg-white px-4 py-2.5 font-medium text-[#355785] transition hover:bg-[#f3f7ff] sm:w-auto"
						>
							Cancelar
						</button>
						<button
							type="submit"
							disabled={loading}
							className="w-full rounded-xl px-5 py-2.5 font-semibold text-white shadow-[0_8px_18px_rgba(15,75,180,0.34)] transition hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
							style={{
								background:
									"linear-gradient(120deg, #0f2f66 0%, #0f4bb4 60%, #2f6fd6 100%)",
								border: "none",
							}}
						>
							{loading ? "Guardando..." : "Crear cuenta"}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}
