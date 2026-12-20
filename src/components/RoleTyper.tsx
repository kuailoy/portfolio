'use client'

import TypeIt from 'typeit-react'

interface RoleTyperProps {
  roles: Array<{ text: string; pause: number }>
}

// The old typing effect, kept as-is for now; its final form is decided in step 9.
export default function RoleTyper({ roles }: RoleTyperProps) {
  return (
    <TypeIt
      options={{ loop: true, speed: 75 }}
      getBeforeInit={instance => {
        roles.forEach(({ text, pause }) => {
          instance = instance.type(text).pause(pause).delete()
        })
        return instance
      }}
    />
  )
}
