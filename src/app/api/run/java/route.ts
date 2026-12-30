import { NextRequest, NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'
import fs from 'fs'
import path from 'path'
import os from 'os'

const execAsync = promisify(exec)

export async function POST(req: NextRequest) {
  const { code, tests } = await req.json()
  if (typeof code !== 'string' || typeof tests !== 'string') {
    return NextResponse.json({ passed: false, error: 'code ve tests gerekli' }, { status: 400 })
  }

  // javac requires a public class to live in a file with the same name, so each
  // submission gets its own directory containing Main.java.
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codecrafter_java_'))
  const tmpFile = path.join(tmpDir, 'Main.java')
  const className = 'Main'
  const javaCode = `
public class ${className} {
    public static void main(String[] args) {
        try {
            ${tests}
            System.out.println("ALL_TESTS_PASSED");
        } catch(Throwable e) {
            System.out.println("TEST_FAILED:" + e.getMessage());
        }
    }
    ${code}
}
`

  try {
    fs.writeFileSync(tmpFile, javaCode)
    await execAsync(`javac -d "${tmpDir}" "${tmpFile}"`, { timeout: 10000 })
    const { stdout, stderr } = await execAsync(`java -cp "${tmpDir}" ${className}`, { timeout: 5000 })

    if (stdout.includes('ALL_TESTS_PASSED')) {
      return NextResponse.json({ passed: true })
    }
    const failMatch = stdout.match(/TEST_FAILED:(.*)/)
    return NextResponse.json({ passed: false, error: failMatch ? failMatch[1].trim() : stderr.trim() || 'Test başarısız' })
  } catch (err: any) {
    return NextResponse.json({ passed: false, error: err.stderr?.trim() || err.message || 'Java çalıştırma hatası' })
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }) } catch {}
  }
}
