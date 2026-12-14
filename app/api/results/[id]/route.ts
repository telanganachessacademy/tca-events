import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAdminAuthenticated } from "@/lib/auth"

export const dynamic = "force-dynamic"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await isAdminAuthenticated()
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const existing = await prisma.chessResult.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: "Result not found." }, { status: 404 })
    }

    const body = await request.json()
    const { title, tournamentDate, category, district, resultsUrl, description } = body

    if (resultsUrl !== undefined && !/^https?:\/\//i.test(String(resultsUrl).trim())) {
      return NextResponse.json(
        { error: "resultsUrl must start with http:// or https://" },
        { status: 400 }
      )
    }

    const result = await prisma.chessResult.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: String(title).trim() }),
        ...(tournamentDate !== undefined && {
          tournamentDate: new Date(tournamentDate),
        }),
        ...(category !== undefined && { category: String(category).trim() }),
        ...(district !== undefined && { district: String(district).trim() }),
        ...(resultsUrl !== undefined && {
          resultsUrl: String(resultsUrl).trim(),
        }),
        ...(description !== undefined && {
          description: description ? String(description).trim() : null,
        }),
      },
    })

    return NextResponse.json({ result })
  } catch (error) {
    console.error("PATCH /api/results/[id] error:", error)
    return NextResponse.json(
      { error: "Failed to update tournament result." },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await isAdminAuthenticated()
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const existing = await prisma.chessResult.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: "Result not found." }, { status: 404 })
    }

    await prisma.chessResult.delete({ where: { id } })
    return NextResponse.json({ deleted: true })
  } catch (error) {
    console.error("DELETE /api/results/[id] error:", error)
    return NextResponse.json(
      { error: "Failed to delete tournament result." },
      { status: 500 }
    )
  }
}
