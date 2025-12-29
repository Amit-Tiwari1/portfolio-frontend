import { useContext } from "react"
import BlogContext from "../context/BlogContext"

export const useBlogs = () => {
    const context = useContext(BlogContext)
    if (!context) throw new Error("useBlogs must be inside BlogProvider")
    return context
  }
  