import FileUploader from "../components/FileUploader";
import ChatWindow from "../components/ChatWindow";

const Home = () => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 min-h-screen bg-gray-950 text-white">
			<div className="md:col-span-3">
				<FileUploader />
			</div>

			<div className="md:col-span-9">
				<ChatWindow />
			</div>
		</div>
	);
};

export default Home;
