import fs from "fs"
import path from "path"

// Backup system for Trust Export data
class BackupManager {
  constructor() {
    this.backupDir = path.join(process.cwd(), "backups")
    this.ensureBackupDirectory()
  }

  ensureBackupDirectory() {
    if (!fs.existsSync(this.backupDir)) {
      fs.mkdirSync(this.backupDir, { recursive: true })
    }
  }

  createBackup() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const backupFile = path.join(this.backupDir, `backup-${timestamp}.json`)

    // Get data from localStorage simulation
    const data = {
      customers: this.getStoredData("customers"),
      suppliers: this.getStoredData("suppliers"),
      products: this.getStoredData("products"),
      sales: this.getStoredData("sales"),
      users: this.getStoredData("users"),
      timestamp: new Date().toISOString(),
      version: "1.0.0",
    }

    fs.writeFileSync(backupFile, JSON.stringify(data, null, 2))
    console.log(`Backup created: ${backupFile}`)

    // Keep only last 30 backups
    this.cleanOldBackups()

    return backupFile
  }

  getStoredData(key) {
    try {
      // In a real implementation, this would read from your data store
      return JSON.parse(localStorage.getItem(`trust_${key}`) || "[]")
    } catch (error) {
      console.error(`Error reading ${key}:`, error)
      return []
    }
  }

  restoreBackup(backupFile) {
    try {
      const data = JSON.parse(fs.readFileSync(backupFile, "utf8"))

      // Restore each data type
      Object.keys(data).forEach((key) => {
        if (key !== "timestamp" && key !== "version") {
          localStorage.setItem(`trust_${key}`, JSON.stringify(data[key]))
        }
      })

      console.log(`Backup restored from: ${backupFile}`)
      return true
    } catch (error) {
      console.error("Error restoring backup:", error)
      return false
    }
  }

  cleanOldBackups() {
    const files = fs
      .readdirSync(this.backupDir)
      .filter((file) => file.startsWith("backup-") && file.endsWith(".json"))
      .map((file) => ({
        name: file,
        path: path.join(this.backupDir, file),
        time: fs.statSync(path.join(this.backupDir, file)).mtime,
      }))
      .sort((a, b) => b.time - a.time)

    // Keep only the 30 most recent backups
    if (files.length > 30) {
      files.slice(30).forEach((file) => {
        fs.unlinkSync(file.path)
        console.log(`Deleted old backup: ${file.name}`)
      })
    }
  }

  listBackups() {
    const files = fs
      .readdirSync(this.backupDir)
      .filter((file) => file.startsWith("backup-") && file.endsWith(".json"))
      .map((file) => ({
        name: file,
        path: path.join(this.backupDir, file),
        time: fs.statSync(path.join(this.backupDir, file)).mtime,
        size: fs.statSync(path.join(this.backupDir, file)).size,
      }))
      .sort((a, b) => b.time - a.time)

    return files
  }
}

// Auto-backup every 6 hours
const backupManager = new BackupManager()

setInterval(
  () => {
    backupManager.createBackup()
  },
  6 * 60 * 60 * 1000,
) // 6 hours

// Initial backup
backupManager.createBackup()

export default backupManager
