import { Routes, Route, Link } from 'react-router-dom'
import { OffersPage } from './pages/OffersPage'
import { WalletPage } from './pages/WalletPage'
import { LinkBuilderPage } from './pages/LinkBuilderPage'
import { AdminPage } from './pages/AdminPage'
import { ReferralPage } from './pages/ReferralPage'
import { HomePage } from './pages/HomePage'
import { Container, AppBar, Toolbar, Typography, Button } from '@mui/material'

export default function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            CashKaro Pro
          </Typography>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/offers">Offers</Button>
          <Button color="inherit" component={Link} to="/wallet">Wallet</Button>
          <Button color="inherit" component={Link} to="/link-builder">Link Builder</Button>
          <Button color="inherit" component={Link} to="/referrals">Referrals</Button>
          <Button color="inherit" component={Link} to="/admin">Admin</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 2 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/link-builder" element={<LinkBuilderPage />} />
          <Route path="/referrals" element={<ReferralPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Container>
    </>
  )
}
