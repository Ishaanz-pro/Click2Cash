import { useState } from 'react'
import { TextField, Button, Stack, Typography } from '@mui/material'

export function LinkBuilderPage() {
  const [url, setUrl] = useState('https://www.example.com/product/123?utm_source=cashkaro')
  const [aff, setAff] = useState('CK12345')
  const [result, setResult] = useState('')

  const build = () => {
    const u = new URL(url)
    u.searchParams.set('utm_source', 'cashkaro')
    u.searchParams.set('aff_id', aff)
    setResult(u.toString())
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Affiliate Link Builder</Typography>
      <TextField label="Base URL" value={url} onChange={e => setUrl(e.target.value)} fullWidth />
      <TextField label="Affiliate ID" value={aff} onChange={e => setAff(e.target.value)} />
      <Button variant="contained" onClick={build}>Generate</Button>
      {result && <TextField label="Result" value={result} fullWidth />} 
    </Stack>
  )
}
