import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

import TrainersTable from "./TrainersTable";
import StudentsAttendancePage from "./StudentsAttendancePage";
import FeesDetailsPage from "./FeesDetailsPage";
import AddStudentDetailsPage from "./AddStudentDetailsPage";
import PaymentsPage from "./PaymentsPage";
import { Pagination } from "./shared";
import Editprofile from "./Editprofile";
import MyStudents from "./MyStudents";
import DemoClasses from "./DemoClasses";
import InstituteBookedDemos from "./InstituteBookedDemos";
import TermsAndConditions from "../../pages/Terms";
import PrivacyPolicy from "../../pages/Privacy";
import { db } from "../../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

/* =============================
   🔥 NEW ROLE STATE
============================= */
const TrainersDashboard = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Home");
  const [view, setView] = useState("trainersData");
  const [trainers, setTrainers] = useState([]);
  const [trainerType, setTrainerType] = useState("Trainer"); // NEW

  const studentLabel = trainerType === "Therapist" ? "Patients" : "Students";
  const trainerLabel = trainerType === "Therapist" ? "Therapist" : "Trainer";

  const sidebarItems = [
    "Home",
    `My${studentLabel}`,
    "Demo Classes",
    "Booked Demos",
    `${studentLabel} Attendance`,
    "Fees Details",
    `Add ${studentLabel} Details`,
    "Inbox",
    "Shop",
    "Editprofile",
    "Categories",
    "Reports",
    "Payment Details",
    "Terms & Conditions",
    "Privacy Policy",
    "Log Out",
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [search, setSearch] = useState("");

  /* =============================
     🔥 FETCH TRAINER TYPE
  ============================= */
  useEffect(() => {
    const fetchTrainerType = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const q = query(
          collection(db, "trainers"),
          where("__name__", "==", user.uid),
        );

        const snap = await getDocs(q);
        if (!snap.empty) {
          const data = snap.docs[0].data();
          setTrainerType(data.trainerType || "Trainer");
        }
      } catch (err) {
        console.error("Error fetching trainer type:", err);
      }
    };

    fetchTrainerType();
  }, []);

  /* =============================
   🔥 FETCH STUDENTS
============================= */
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const q = query(
          collection(db, "trainerstudents"),
          where("trainerUID", "==", user.uid),
        );

        const snap = await getDocs(q);

        const studentsData = snap.docs.map((doc) => ({
          id: doc.id,
          name: `${doc.data().firstName || ""} ${doc.data().lastName || ""}`,
          batch: doc.data().category || "N/A",
          phone: doc.data().phoneNumber || "N/A",
        }));

        setTrainers(studentsData);
      } catch (error) {
        console.error("Error fetching trainer students:", error);
      }
    };

    fetchStudents();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const filteredTrainers = useMemo(
    () =>
      trainers.filter((t) =>
        t.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [trainers, search],
  );

  const totalPages = Math.ceil(filteredTrainers.length / itemsPerPage);

  const paginatedTrainers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTrainers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTrainers, currentPage]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const handleMenuClick = (item) => {
    setActiveMenu(item);

    if (item === "Log Out") return handleLogout();
    if (item === "Home") return setView("trainersData");
    if (item === `My${studentLabel}`) return setView("MyStudents");
    if (item === `${studentLabel} Attendance`)
      return setView("studentsAttendance");
    if (item === "Fees Details") return setView("feesDetails");
    if (item === `Add ${studentLabel} Details`) return setView("addStudent");
    if (item === "Payment Details") return setView("paymentDetails");
    if (item === "Editprofile") return setView("Editprofile");
    if (item === "Demo Classes") return setView("demoClasses");
    if (item === "Booked Demos") return setView("bookedDemos");
    if (item === "Terms & Conditions") return setView("terms");
    if (item === "Privacy Policy") return setView("privacy");
    if (item === "Shop") return navigate("/shop");

    setView("notConnected");
  };

  const renderMainContent = () => {
    if (view === "MyStudents") return <MyStudents />;
    if (view === "Editprofile") return <Editprofile />;
    if (view === "studentsAttendance") return <StudentsAttendancePage />;
    if (view === "feesDetails") return <FeesDetailsPage />;
    if (view === "addStudent") return <AddStudentDetailsPage />;
    if (view === "paymentDetails") return <PaymentsPage />;
    if (view === "demoClasses") return <DemoClasses />;
    if (view === "bookedDemos") return <InstituteBookedDemos />;
    if (view === "terms") return <TermsAndConditions />;
    if (view === "privacy") return <PrivacyPolicy />;

    if (view === "notConnected") {
      return (
        <div className="flex items-center justify-center h-full text-center">
          <div>
            <h1 className="text-3xl font-bold text-orange-500 mb-3">
              🚧 Page Not Connected
            </h1>
            <p className="text-gray-500">
              This section is not implemented yet.
            </p>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="flex items-center mb-4">
          <div className="flex items-center bg-gray-100 border border-gray-300 rounded-full px-5 py-2 w-full max-w-md">
            <span className="mr-2 text-lg text-[#7C4A1D]">🔍</span>
            <input
              type="text"
              placeholder={`Search ${trainerLabel.toLowerCase()} by name...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm w-full text-[#5D3A09]"
            />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-orange-500 mb-4">
          {trainerLabel}s Data
        </h1>

        <TrainersTable
          rows={paginatedTrainers}
          onDelete={(id) =>
            setTrainers((prev) => prev.filter((t) => t.id !== id))
          }
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </>
    );
  };

  return (
    <div className="min-h-screen flex bg-white text-[#5D3A09]">
      <aside className="w-72 bg-[#FFF7ED] flex flex-col border-r border-orange-200">
        <div className="flex items-center gap-3 px-4 py-4 border-b border-orange-800">
          <div className="w-10 h-10 rounded-full bg-orange-700" />
          <span className="text-xl font-extrabold">Institute Name</span>
        </div>

        <div className="flex-1 bg-[#FFF7EC] text-[#5D3A09] text-lg overflow-y-auto">
          {sidebarItems.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleMenuClick(item)}
              className={`w-full text-left px-4 py-3 border-b border-orange-200 transition-all ${
                item === activeMenu
                  ? "bg-[#F97316] text-white font-semibold rounded-md mx-2"
                  : "hover:bg-[#FED7AA]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 bg-white px-10 py-8 overflow-y-auto">
        {renderMainContent()}
      </main>
    </div>
  );
};

export default TrainersDashboard;
