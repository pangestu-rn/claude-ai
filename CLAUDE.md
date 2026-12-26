# Studio video

Repo ini membuat video dengan Claude Code. Balas dalam bahasa Indonesia.

- Untuk setiap permintaan video, mulai dari skill `buat-video` (`.claude/skills/buat-video/SKILL.md`).
- `studio/` berisi alatnya, `proyek/<nama>/` berisi satu video per folder, `video/` adalah mesin animasi 2D sebelumnya. `studio` memakai tokoh dari `video/tokoh.js`, jadi perubahan di sana mengubah keduanya.
- Skill pihak ketiga dikunci per commit di `studio/sumber-skill.json` dan tidak di-commit ke repo.
- Tes: `npm test`.
