import { describe, expect, test, vi, afterEach } from 'vitest'
import { getDogImage } from '../controllers/dogController'
import * as dogService from '../services/dogService'

function createMockRes() {
  const res: any = {}
  res.status = vi.fn().mockReturnValue(res)
  res.json = vi.fn().mockReturnValue(res)
  return res
}

describe('dogController', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('Test 3: positive - returns success true and mocked service data', async () => {
    const mockedServiceData = {
      imageUrl: 'https://images.dog.ceo/breeds/stbernard/test.jpg',
      status: 'success'
    }

    vi.spyOn(dogService, 'getRandomDogImage')
      .mockResolvedValue(mockedServiceData)

    const req = {} as any
    const res = createMockRes()

    await getDogImage(req, res)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: mockedServiceData
    })
  })
})