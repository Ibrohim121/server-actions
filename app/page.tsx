import { addName, getNames } from "./action";

export default async function Home() {
  const names = await getNames();

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Server Actions Test</h1>

      {/* Formani yuborish */}
      <form action={addName} style={{ marginBottom: "20px" }}>
        <input 
          name="username" 
          placeholder="Ismingizni yozing..." 
          required 
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Qo'shish
        </button>
      </form>

      {/* Ro'yxatni chiqarish */}
      <h2>Foydalanuvchilar:</h2>
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </main>
  );
}