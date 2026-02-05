import { createFileRoute } from "@tanstack/react-router";
import { MockTodos } from "@/modules/mockTodos/components/mockTodos";
import { MockTodosFeatured } from "@/modules/mockTodos/components/mockTodosFeatured";
import { Profile } from "@/modules/profile/component/profile";
import { useProfile } from "@/modules/profile/hooks/useProfile";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	const { data } = useProfile();
	return (
		<div>
			<header className="flex justify-between p-4 bg-zinc-100 border-b">
				<div>Todos</div>
				<Profile />
			</header>
			<h3>Todos of {data?.data?.email}: </h3>
			<div className="grid grid-cols-2">
				<MockTodos />
				<MockTodosFeatured />
			</div>
		</div>
	);
}
