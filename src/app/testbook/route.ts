import { NextResponse } from 'next/server';

// This is a temporary route to serve the student book directly for printing
export async function GET() {
  try {
    // Read the PDF generated earlier
    const pdfPath = 'C:/Users/DELL/Desktop/Inglizi.com/public/books/lakaart/student-book.pdf';
    const pdfBuffer = await require('fs').promises.readFile(pdfPath);

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline; filename="LAKAART-Student-Book.pdf"',
      },
    });
  } catch (e) {
    return new NextResponse('PDF not found, please generate it first.', { status: 404 });
  }
}