import React, { useEffect } from "react";
import { dummyResumeData } from "../assets/assets";
import ResumePreview from "../components/ResumePreview";
import Loader from "../components/Loader";
import { ArrowLeftIcon } from "lucide-react";

const Preview = () => {
  const { resumeId } = useParams();
  const [resumeData, setResumeData] = React.useState(null);
  const [isloading, setIsloading] = React.useState(true);

  const loadResume = async () => {
    const resume = dummyResumeData.find((r) => r._id === resumeId);
    if (resume) {
      setResumeData(resume);
      document.title = resume.title;
    }
    setIsloading(false);
  };

  useEffect(() => {
    loadResume();
  }, [resumeId]);
  return resumeData ? (
    <div className="bg-slate-400">
      <div className="max-w-3xl mx-auto py-10">
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
          className="py-4 bg-white"
        />
      </div>
    </div>
  ) : (
    <div className="">
      {isloading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center justify-center h-screen">
          <p className="text-center text-6xl text-slate-400 font-medium">
            Resume not found
          </p>
          <a
            className="mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-greeen-400 flex items-center transition-colors"
            href="/"
          >
            <ArrowLeftIcon className="size-4 mr-2" />
          </a>
        </div>
      )}
    </div>
  );
};

export default Preview;
