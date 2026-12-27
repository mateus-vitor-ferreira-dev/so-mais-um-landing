'use client'

import ErrorPage from '@/components/ErrorPage'

export default function Error({ retry }: { retry: () => void }) {
  return <ErrorPage retry={retry} />
}
