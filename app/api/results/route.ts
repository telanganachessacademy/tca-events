import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAdminAuthenticated } from "@/lib/auth"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const results = await prisma.chessResult.findMany({
      orderBy: [{ tournamentDate: "desc" }, { createdAt: "desc" }],
    })
    return NextResponse.json({ results })
  } catch (error) {
    console.error("GET /api/results error:", error)
    return NextResponse.json(
      { error: "Failed to fetch tournament results.", results: [] },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const isAdmin = await isAdminAuthenticated()
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { title, tournamentDate, category, district, resultsUrl, description } = body

    if (!title || !tournamentDate || !resultsUrl) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: title, tournamentDate, and resultsUrl are required.",
        },
        { status: 400 }
      )
    }

    const normalizedUrl = String(resultsUrl).trim()
    if (!/^https?:\/\//i.test(normalizedUrl)) {
      return NextResponse.json(
        { error: "resultsUrl must start with http:// or https://" },
        { status: 400 }
      )
    }

    const result = await prisma.chessResult.create({
      data: {
        title: String(title).trim(),
        tournamentDate: new Date(tournamentDate),
        category: category ? String(category).trim() : "classical",
        district: district ? String(district).trim() : "Hyderabad",
        resultsUrl: normalizedUrl,
        description: description ? String(description).trim() : null,
      },
    })

    return NextResponse.json({ result }, { status: 201 })
  } catch (error) {
    console.error("POST /api/results error:", error)
    return NextResponse.json(
      { error: "Failed to create tournament result." },
      { status: 500 }
    )
  }
}
