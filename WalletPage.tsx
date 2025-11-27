import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Typography, Stack, Card, CardContent } from '@mui/material'

export function WalletPage() {
  const { data } = useQuery({ queryKey: ['wallet'], queryFn: async () => (await axios.get('/api/wallet')).data })
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Wallet</Typography>
      <Card>
        <CardContent>
          <Typography>Pending: ₹{data?.wallet?.pending ?? 0}</Typography>
          <Typography>Confirmed: ₹{data?.wallet?.confirmed ?? 0}</Typography>
          <Typography>Withdrawn: ₹{data?.wallet?.withdrawn ?? 0}</Typography>
        </CardContent>
      </Card>
      <Typography variant="h6">Orders</Typography>
      {data?.orders?.map((o: any) => (
        <Card key={o.id}><CardContent>
          <Typography>Merchant: {o.merchant}</Typography>
          <Typography>Status: {o.status}</Typography>
          <Typography>Amount: ₹{o.amount} | Cashback: ₹{o.cashback}</Typography>
        </CardContent></Card>
      ))}
    </Stack>
  )
}
