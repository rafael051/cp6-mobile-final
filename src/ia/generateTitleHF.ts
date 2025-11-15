// Importar o axios para realizar requisições HTTP
import axios from "axios";

// 🔐 Token do Hugging Face (via EXPO_PUBLIC_HF_API_KEY)
const HF_API_KEY = process.env.EXPO_PUBLIC_HF_API_KEY;

// ✅ Novo endpoint usando o Router do Hugging Face
const HF_API_URL =
    "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn";

type HFItem = {
    summary_text?: string;
    generated_text?: string;
};

// 🔁 Fallback local: gera um título simples a partir do conteúdo
function generateLocalTitle(content: string): string {
    const clean = content
        .replace(/\s+/g, " ")
        .replace(/\n+/g, " ")
        .trim();

    if (!clean) return "Nota sem título";

    // pega as primeiras 8 palavras
    const words = clean.split(" ").slice(0, 8);
    let title = words.join(" ");

    // corta em 50 caracteres no máximo
    if (title.length > 50) {
        title = title.slice(0, 47).trim() + "...";
    }

    // capitaliza primeira letra
    title = title.charAt(0).toUpperCase() + title.slice(1);

    return title;
}

export async function generateTitleFromContentHF(content: string): Promise<string> {
    // Se o conteúdo estiver vazio, retorna uma string vazia
    if (!content.trim()) return "";

    // Só pra conferir se a env chegou mesmo no bundle
    console.log(
        "HF_API_KEY carregada?",
        HF_API_KEY ? HF_API_KEY.slice(0, 10) + "..." : "UNDEFINED"
    );

    // Se não tiver chave, já cai direto no título local
    if (!HF_API_KEY) {
        console.warn("⚠ HF_API_KEY não configurada. Usando título local.");
        return generateLocalTitle(content);
    }

    try {
        const response = await axios.post(
            HF_API_URL,
            {
                inputs: content,
                parameters: {
                    max_length: 20,
                    min_length: 10,
                    do_sample: false,
                    early_stopping: true,
                },
            },
            {
                headers: {
                    Authorization: `Bearer ${HF_API_KEY}`,
                    "Content-Type": "application/json",
                },
                timeout: 30000,
                // Aceita JSON; se vier HTML de erro 503/500, vamos tratar no catch
            }
        );

        console.log("HF resposta bruta:", response.data);

        const data = response.data as HFItem[] | HFItem;

        let generatedText = "";

        if (Array.isArray(data)) {
            generatedText =
                data[0]?.summary_text ||
                data[0]?.generated_text ||
                "";
        } else if (data && typeof data === "object") {
            generatedText =
                data.summary_text ||
                data.generated_text ||
                "";
        }

        const finalText = (generatedText || "").trim();

        if (!finalText) {
            console.log("⚠ HF não retornou texto. Usando título local.");
            return generateLocalTitle(content);
        }

        return finalText;
    } catch (error: any) {
        console.log(
            "Erro Hugging Face IA",
            error?.response?.status,
            error?.response?.data || error.message
        );
        // 🚨 Qualquer erro (500, 503, Network...) cai pro fallback local
        return generateLocalTitle(content);
    }
}
