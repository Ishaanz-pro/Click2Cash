import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Grid, Card, CardContent, Typography } from '@mui/material'

export function OffersPage() {
  const { data } = useQuery({
    queryKey: ['offers'],
    queryFn: async () => (await axios.get('/api/offers')).data,
  })

  return (
    <Grid container spacing={2}>
      {data?.offers?.map((o: any) => (
        <Grid item xs={12} md={6} lg={4} key={o.id}>
          <Card>
            <CardContent>
              <Typography variant="h6">{o.merchant}</Typography>
              <Typography variant="body2">{o.title}</Typography>
              <Typography variant="caption">Cashback: {o.cashback}%</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
