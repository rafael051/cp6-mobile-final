// File: app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: "#1e293b" },
                headerTintColor: "#ffffff",
                headerTitleAlign: "center",
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    title: "Minhas Notas",
                    animation: "slide_from_right",
                }}
            />

            <Stack.Screen
                name="add"
                options={{
                    title: "Nova Nota",
                    // efeito de transição diferente
                    animation: "slide_from_bottom",
                    presentation: "modal",
                }}
            />

            <Stack.Screen
                name="edit/[id]"
                options={{
                    title: "Editar Nota",
                    // outro estilo de transição
                    animation: "fade_from_bottom",
                }}
            />
        </Stack>
    );
}
