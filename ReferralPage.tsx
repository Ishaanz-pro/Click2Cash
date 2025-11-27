import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Typography, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material'

export function ReferralPage() {
  const { data } = useQuery({ queryKey: ['referrals'], queryFn: async () => (await axios.get('/api/referrals')).data })
  return (
    <>
      <Typography variant="h5" gutterBottom>Referral Leaderboard</Typography>
      <Table>
        <TableHead><TableRow>
          <TableCell>User</TableCell><TableCell>Referrals</TableCell><TableCell>Earnings</TableCell>
        </TableRow></TableHead>
        <TableBody>
          {data?.leaderboard?.map((r: any) => (
            <TableRow key={r.user}><TableCell>{r.user}</TableCell><TableCell>{r.count}</TableCell><TableCell>₹{r.earnings}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
