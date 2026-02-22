import { describe, expect, test, vi, afterEach } from 'vitest'
import { getRandomDogImage } from '../services/dogService'

describe('dogService', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  test('Test 1: positive - returns imageUrl and success, fetch called once', async () => {
    const mockedDogApiData = {
      message: 'https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg',
      status: 'success'
    }

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue(mockedDogApiData)
    })

    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch)

    const result = await getRandomDogImage()

    expect(result.imageUrl).toBe(mockedDogApiData.message)
    expect(result.status).toBe('success')
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  test('Test 2: negative - rejects when response.ok is false', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    })

    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch)

    await expect(getRandomDogImage())
      .rejects
      .toThrow('Failed to fetch dog image: Dog API returned status 500')

    expect(fetchMock).toHaveBeenCalledOnce()
  })
})