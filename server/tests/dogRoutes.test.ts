import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest'
import express from 'express'
import request from 'supertest'
import dogRoutes from '../routes/dogRoutes'

describe('dogRoutes', () => {
  let app: express.Express

  beforeEach(() => {
    app = express()
    app.use(express.json())
    app.use('/api/dogs', dogRoutes)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  test('Test 4: GET /api/dogs/random returns 200 and mocked JSON (via mocked fetch)', async () => {
    const mockedDogApiData = {
      message: 'https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg',
      status: 'success'
    }

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue(mockedDogApiData)
    })

    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch)

    const response = await request(app).get('/api/dogs/random')

    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
    expect(response.body.data.imageUrl).toBe(mockedDogApiData.message)
    expect(response.body.data.status).toBe('success')

    expect(fetchMock).toHaveBeenCalledOnce()
  })

  test('Test 5: GET /api/dogs/random returns 500 and error JSON when fetch fails', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    })

    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch)

    const response = await request(app).get('/api/dogs/random')

    expect(response.status).toBe(500)
    expect(response.body.success).toBe(false)
    expect(response.body).toHaveProperty('error')
    // точное сообщение (у тебя так формируется в dogService catch)
    expect(response.body.error).toBe('Failed to fetch dog image: Dog API returned status 500')

    expect(fetchMock).toHaveBeenCalledOnce()
  })
})