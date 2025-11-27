import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Typography, Grid, Card, CardContent } from '@mui/material'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export function AdminPage() {
  const { data } = useQuery({ queryKey: ['admin-metrics'], queryFn: async () => (await axios.get('/api/admin/metrics')).data })
  const series = data?.series ?? []
  return (
    <>
      <Typography variant="h5" gutterBottom>Admin Analytics</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Daily Clicks</Typography>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={series}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="clicks" stroke="#1976d2" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Conversions</Typography>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={series}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="conversions" stroke="#2e7d32" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}
