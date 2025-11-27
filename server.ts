// @ts-nocheck
import { createServer, Model, Factory } from 'miragejs'

export function makeServer({ environment = 'development' } = {}) {
  const server = createServer({
    environment,
    models: {
      offer: Model,
      order: Model,
      referral: Model,
    },
    factories: {
      offer: Factory.extend({
        merchant(i: number) { return ['Amazon','Flipkart','Myntra','Ajio','Nykaa'][i % 5] },
        title(i: number) { return `Offer ${i+1}: Save up to ${10 + (i%5)*5}%` },
        cashback(i: number) { return 5 + (i % 6) * 3 },
      }),
    },
    seeds(s) {
      s.createList('offer', 15)
      s.db.loadData({
        wallet: { pending: 320, confirmed: 980, withdrawn: 1500 },
        orders: [
          { id: 'o1', merchant: 'Amazon', status: 'Pending', amount: 1200, cashback: 60 },
          { id: 'o2', merchant: 'Myntra', status: 'Confirmed', amount: 2200, cashback: 110 },
        ],
        referrals: {
          leaderboard: [
            { user: 'Arjun', count: 42, earnings: 1260 },
            { user: 'Neha', count: 35, earnings: 1050 },
            { user: 'Zara', count: 29, earnings: 870 },
          ]
        },
        admin: {
          series: [
            { day: 'Mon', clicks: 140, conversions: 7 },
            { day: 'Tue', clicks: 180, conversions: 9 },
            { day: 'Wed', clicks: 210, conversions: 12 },
            { day: 'Thu', clicks: 160, conversions: 8 },
            { day: 'Fri', clicks: 230, conversions: 13 },
            { day: 'Sat', clicks: 190, conversions: 10 },
            { day: 'Sun', clicks: 170, conversions: 8 },
          ]
        }
      })
    },
    routes() {
      this.namespace = 'api'
      this.get('/offers', (s) => ({ offers: s.schema.all('offer').models }))
      this.get('/wallet', (s) => ({ wallet: s.db.wallet, orders: s.db.orders }))
      this.get('/referrals', (s) => s.db.referrals)
      this.get('/admin/metrics', (s) => s.db.admin)
    },
  })

  return server
}
