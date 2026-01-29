import React, { useState } from "react";
import {
  setDoc,
  doc,
  updateDoc,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { db, secondaryAuth } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

const inputClass =
  "w-full border border-gray-300 rounded-md px-4 py-3 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400";

const labelClass = "text-sm font-semibold";


const DEFAULT_PASSWORD = "123456";

const AddTrainerDetailsPage = () => {
  const { user, institute } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    category: "",
    joinedDate: "",
    email: "",
    phone: "",
    certificates: "",
    monthlySalary: "",
    lpa: "",

    // ✅ New Optional Fields
    pfNumber: "",
    trainerId: "",
    bankName: "",
    ifscCode: "",
    accountNumber: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || institute?.role !== "institute") {
      alert("Unauthorized access");
      return;
    }

    try {
      const trainerCredential = await createUserWithEmailAndPassword(
        secondaryAuth,
        formData.email,
        DEFAULT_PASSWORD,
      );

      const trainerUid = trainerCredential.user.uid;

      await setDoc(doc(db, "InstituteTrainers", trainerUid), {
        ...formData, // ✅ Empty optional fields saved automatically
        trainerUid,
        instituteId: user.uid,
        role: "trainer",
        createdAt: serverTimestamp(),
      });

      await updateDoc(doc(db, "institutes", user.uid), {
        trainers: arrayUnion(trainerUid),
      });

      alert("Trainer added & login created (password: 123456)");

      setFormData({
        firstName: "",
        lastName: "",
        category: "",
        joinedDate: "",
        email: "",
        phone: "",
        certificates: "",
        monthlySalary: "",
        lpa: "",
        pfNumber: "",
        trainerId: "",
        bankName: "",
        ifscCode: "",
        accountNumber: "",
      });
    } catch (error) {
      console.error("Trainer creation failed:", error);
      alert(error.message);
    }
  };

   return (
    <div className="h-full flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl bg-white text-black rounded-xl shadow-lg px-12 py-10">
        <h1 className="text-2xl md:text-3xl font-extrabold mb-8">
          Add Trainer Details
        </h1>

        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* First & Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>First Name</label>
              <input
                className={inputClass}
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Last Name</label>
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

          {/* Category & Joined Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Category</label>
              <input
                className={inputClass}
                placeholder="Category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Joined Date</label>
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

          {/* Email & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>E-mail</label>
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

            <div className="space-y-2">
              <label className={labelClass}>Phone Number</label>
              <input
                className={inputClass}
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
          </div>

          {/* Salary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Monthly Salary</label>
              <input
                type="number"
                className={inputClass}
                placeholder="Monthly Salary"
                value={formData.monthlySalary}
                onChange={(e) =>
                  setFormData({ ...formData, monthlySalary: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>LPA (Optional)</label>
              <input
                type="number"
                className={inputClass}
                placeholder="LPA"
                value={formData.lpa}
                onChange={(e) =>
                  setFormData({ ...formData, lpa: e.target.value })
                }
              />
            </div>
          </div>

          {/* Trainer ID & PF */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Trainer ID</label>
              <input
                className={inputClass}
                placeholder="Trainer ID"
                value={formData.trainerId}
                onChange={(e) =>
                  setFormData({ ...formData, trainerId: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>PF Number</label>
              <input
                className={inputClass}
                placeholder="PF Number"
                value={formData.pfNumber}
                onChange={(e) =>
                  setFormData({ ...formData, pfNumber: e.target.value })
                }
              />
            </div>
          </div>

          {/* Bank */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Bank Name</label>
              <input
                className={inputClass}
                placeholder="Bank Name"
                value={formData.bankName}
                onChange={(e) =>
                  setFormData({ ...formData, bankName: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>IFSC Code</label>
              <input
                className={inputClass}
                placeholder="IFSC Code"
                value={formData.ifscCode}
                onChange={(e) =>
                  setFormData({ ...formData, ifscCode: e.target.value })
                }
              />
            </div>
          </div>

          {/* Account Number */}
          <div className="space-y-2">
            <label className={labelClass}>Account Number</label>
            <input
              className={inputClass}
              placeholder="Account Number"
              value={formData.accountNumber}
              onChange={(e) =>
                setFormData({ ...formData, accountNumber: e.target.value })
              }
            />
          </div>

          {/* Certificates */}
          <div className="space-y-2">
            <label className={labelClass}>Certificates</label>
            <input
              className={inputClass}
              placeholder="Certificates"
              value={formData.certificates}
              onChange={(e) =>
                setFormData({ ...formData, certificates: e.target.value })
              }
            />
          </div>

          {/* Submit */}
          <div className="pt-6 flex justify-center">
            <button
              type="submit"
              className="bg-orange-500 text-white px-16 py-3 rounded-md text-lg font-extrabold hover:bg-orange-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTrainerDetailsPage;