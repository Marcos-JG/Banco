import { Navigate, Route, Routes } from "react-router-dom"
import { Accounts } from "../../features/accounts/components/Accounts.jsx"
import { DashboardPage } from "../layouts/DashboardPage.jsx"

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />}>
        <Route path="accounts" element={<Accounts />} />
      </Route>
    </Routes>
  )
}