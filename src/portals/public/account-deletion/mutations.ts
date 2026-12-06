import { useMutation } from '@tanstack/react-query'
import { deleteAccount } from './api'

export function useDeleteAccountMutation() {
  return useMutation({
    mutationFn: deleteAccount,
    retry: false,
    gcTime: 0,
  })
}
