import { useMockTodos } from "../hooks/useMockTodos";

export const MockTodosFeatured = () => {
	const { data, isLoading } = useMockTodos();

	console.log(isLoading);

	if (isLoading) {
		return <div className="text-4xl animate-pulse">Loading Mock Todos...</div>;
	}

	if (!data) {
		return <div>No todos at all</div>;
	}

	return (
		<div>
			<div>
				{data.slice(0, 3).map((todo) => {
					return (
						<div key={todo.id}>
							<div>{todo.title}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};
