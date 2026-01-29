import React, { useState } from "react";
import {
  doc,
  setDoc,
  updateDoc,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { db, secondaryAuth } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

const inputClass =
  "w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400";

const textareaClass =
  "w-full border border-gray-300 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400";


const DEFAULT_PASSWORD = "123456";

const AddStudentDetailsPage = () => {
  const { user, institute } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "", // ✅ NEW
    category: "",
    batchNumber: "", // ✅ NEW
    joinedDate: "",
    email: "",
    phone: "",
    studentFee: "",
    address: "", // ✅ NEW
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || institute?.role !== "institute") {
      alert("Unauthorized");
      return;
    }

    try {
      const studentCredential = await createUserWithEmailAndPassword(
        secondaryAuth,
        formData.email,
        DEFAULT_PASSWORD,
      );

      const studentUid = studentCredential.user.uid;

      await setDoc(doc(db, "students", studentUid), {
        ...formData,
        uid: studentUid,
        role: "student",
        instituteId: user.uid,
        createdAt: serverTimestamp(),
      });

      await updateDoc(doc(db, "institutes", user.uid), {
        students: arrayUnion(studentUid),
      });

      alert("Student created successfully (Password: 123456)");

      setFormData({
        firstName: "",
        lastName: "",
        fatherName: "",
        category: "",
        batchNumber: "",
        joinedDate: "",
        email: "",
        phone: "",
        studentFee: "",
        address: "",
      });
    } catch (error) {
      console.error("Student creation failed:", error);
      alert(error.message);
    }
  };

  return (
    <div className="h-full flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white text-black rounded-xl shadow-lg px-12 py-10 relative">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold">
            Add Student Details
          </h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                First Name
              </label>
              <input
  className={inputClass}
  placeholder="First Name"
  value={formData.firstName}
  onChange={(e) =>
    setFormData({ ...formData, firstName: e.target.value })
  }
/>

            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Last Name
              </label>
              <input
  className={inputClass}
  placeholder="Last Name"
  value={formData.lastName}
  onChange={(e) =>
    setFormData({ ...formData, lastName: e.target.value })
  }
/>
            </div>
          </div>

          {/* Father Name & Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Father Name
              </label>
              <input
  className={inputClass}
  placeholder="Father Name"
  value={formData.fatherName}
  onChange={(e) =>
    setFormData({ ...formData, fatherName: e.target.value })
  }
/>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Category
              </label>
              <input
  className={inputClass}
  placeholder="Category"
  value={formData.category}
  onChange={(e) =>
    setFormData({ ...formData, category: e.target.value })
  }
/>
            </div>
          </div>

          {/* Batch Number & Joined Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Batch Number
              </label>
              <input
  className={inputClass}
  placeholder="Batch Number"
  value={formData.batchNumber}
  onChange={(e) =>
    setFormData({ ...formData, batchNumber: e.target.value })
  }
/>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Joined Date
              </label>
              <input
  type="date"
  className={inputClass}
  value={formData.joinedDate}
  onChange={(e) =>
    setFormData({ ...formData, joinedDate: e.target.value })
  }
/>
            </div>
          </div>

          {/* Student Fee */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Student Fee
            </label>
            <input
  type="number"
  className={inputClass}
  placeholder="Student Fee"
  value={formData.studentFee}
  onChange={(e) =>
    setFormData({ ...formData, studentFee: e.target.value })
  }
/>

          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">E-mail</label>
              <input
  type="email"
  className={inputClass}
  placeholder="E-mail"
  value={formData.email}
  onChange={(e) =>
    setFormData({ ...formData, email: e.target.value })
  }
/>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone number
              </label>
              <input
  className={inputClass}
  placeholder="Phone number"
  value={formData.phone}
  onChange={(e) =>
    setFormData({ ...formData, phone: e.target.value })
  }
/>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold mb-2">Address</label>
            <textarea
  rows="3"
  className={textareaClass}
  placeholder="Address"
  value={formData.address}
  onChange={(e) =>
    setFormData({ ...formData, address: e.target.value })
  }
/>
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              className="bg-orange-500 text-white px-16 py-3 rounded-md text-lg font-extrabold"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentDetailsPage;
