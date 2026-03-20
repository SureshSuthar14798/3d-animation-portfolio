'use client'

import { useState, useEffect, useCallback } from 'react'

export function useTypingEffect(
  words: string[],
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000
) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const type = useCallback(() => {
    const currentWord = words[currentWordIndex]
    
    if (isDeleting) {
      setCurrentText(currentWord.substring(0, currentText.length - 1))
    } else {
      setCurrentText(currentWord.substring(0, currentText.length + 1))
    }
  }, [currentWordIndex, currentText, isDeleting, words])

  useEffect(() => {
    const currentWord = words[currentWordIndex]
    
    let timeout: NodeJS.Timeout

    if (!isDeleting && currentText === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration)
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false)
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
    } else {
      timeout = setTimeout(type, isDeleting ? deletingSpeed : typingSpeed)
    }

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words, type, typingSpeed, deletingSpeed, pauseDuration])

  return currentText
}
