"use client";
import Breadcrump from "@/src/components/Breadcrump";
import { useAddProductMutation,useDeleteProductMutation,useEditProductMutation,useGetProductsQuery,} from "@/src/features/products/productsApi";
import "../../../assets/sass/dashboard.scss";
import { useState, ChangeEvent, FormEvent } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { IoIosSearch } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import azDict from "../../dictionaries/az.json";
import enDict from "../../dictionaries/en.json";
import DashboardSkeleton from "@/src/components/DashboardSkeleton";
import { useParams } from "next/navigation";

const ACTIVITIES = ["Wildlife", "Skiing", "Adventure", "Honeymoon", "Camping"];

const emptyForm = {
  title_en: "",
  title_az: "",
  price: "",
  duration_days: "",
  destination_en: "",
  destination_az: "",
  activity_en: "Adventure",
  activity_az: "",
  description_en: "",
  description_az: "",
  image: "",
};

type FormState = typeof emptyForm;

const isDarkModeActive = (): boolean => {
  if (typeof document === "undefined") return false;
  return (
    document.documentElement.classList.contains("darkmode") ||
    document.body.classList.contains("darkmode") ||
    Boolean(document.querySelector(".darkmode"))
  );
};

export default function DashboardPage() {
  const { data: products, isLoading } = useGetProductsQuery("All");
  const params = useParams();
  const rawLang = params?.locale || params?.lang;
  const lang = Array.isArray(rawLang) ? rawLang[0] : rawLang || "en";
  const isAz = lang === "az";
  const dict = lang === "az" ? azDict : enDict;

  const [view] = useState("grid");

  const [addProduct] = useAddProductMutation();
  const [editProduct] = useEditProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
 const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    const dark = isDarkModeActive();

    if (!form.title_en.trim() || !form.price || !form.image.trim()) {
      setFormError(
        isAz
          ? "Ad (EN), qiymət və şəkil linki mütləqdir!"
          : "Title (EN), price, and image URL are required!"
      );
      return;
    }

    const payload = {
      ...form,
      title_en: form.title_en.trim(),
      price: parseFloat(form.price),
      duration_days: Number(form.duration_days) || 0,
    };

    try {
      if (editingId !== null) {
        await editProduct({ id: editingId, ...payload }).unwrap();
        toast.success(isAz ? "Tur yeniləndi ✅" : "Tour updated ✅", {
          autoClose: 2000,
          theme: dark ? "dark" : "colored",
        });
        setEditingId(null);
      } else {
        await addProduct(payload).unwrap();
        toast.success(isAz ? "Tur əlavə olundu ✅" : "Tour added ✅", {
          autoClose: 2000,
          theme: dark ? "dark" : "colored",
        });
      }
      setForm(emptyForm);
    } catch (err) {
      setFormError(
        isAz
          ? "Əməliyyat zamanı xəta baş verdi."
          : "An error occurred during the operation."
      );
    }
  };

  const handleEdit = (product: ProductItem) => {
    setEditingId(product.id);
    setForm({
      title_en: product.title_en ?? "",
      title_az: product.title_az ?? "",
      price: String(product.price ?? ""),
      duration_days: String(product.duration_days ?? ""),
      destination_en: product.destination_en ?? "",
      destination_az: product.destination_az ?? "",
      activity_en: product.activity_en ?? "Adventure",
      activity_az: product.activity_az ?? "",
      description_en: product.description_en ?? "",
      description_az: product.description_az ?? "",
      image: product.image ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (product: ProductItem) => {
    const dark = isDarkModeActive();

    const result = await Swal.fire({
      title: isAz ? "Silmək istəyirsiniz?" : "Are you sure?",
      text: isAz
        ? `"${product.title_az || product.title_en}" turu silinəcək.`
        : `"${product.title_en}" will be deleted.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: isAz ? "Bəli, sil" : "Yes, delete",
      cancelButtonText: isAz ? "Xeyr" : "Cancel",
      confirmButtonColor: "rgb(251, 91, 50)",
      cancelButtonColor: dark ? "#334155" : "#6c757d",
      background: dark ? "rgb(24, 34, 58)" : "#ffffff",
      color: dark ? "#f8fafc" : "rgb(35, 37, 91)",
      scrollbarPadding: false,
      heightAuto: false,
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await deleteProduct(product.id).unwrap();
      toast.success(isAz ? "Tur silindi 🗑️" : "Tour deleted 🗑️", {
        autoClose: 2000,
        theme: dark ? "dark" : "colored",
      });
    } catch (err) {
      toast.error(
        isAz
          ? "Silinmə zamanı xəta baş verdi."
          : "Error occurred while deleting.",
        {
          autoClose: 2000,
          theme: dark ? "dark" : "colored",
        }
      );
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError("");
  };

  if (isLoading) {
    return (
      <div>
        <DashboardSkeleton lang={lang} view={view} />
      </div>
    );
  }

  const filteredProducts = (products || []).filter(
    (p: ProductItem) =>
      (p.title_en || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.title_az || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.destination_en || "").toLowerCase().includes(search.toLowerCase()) ||
      (p.destination_az || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Breadcrump title={dict.nav.dash} />

      <div className="dashcontainer">
        <h2 className="dashtitle" data-aos="fade-right">
          {isAz ? "Admin Paneli" : "Admin Dashboard"}
        </h2>

        <div className="dashform" data-aos="fade-up">
          <h3>
            {editingId !== null
              ? isAz
                ? "Turu Redaktə Et"
                : "Edit Tour"
              : isAz
              ? "Yeni Tur Əlavə Et"
              : "Add New Tour"}
          </h3>
          {formError && <p className="dasherror">{formError}</p>}

          <form onSubmit={handleSubmit}>
            <div className="formrow">
              <input
                name="title_en"
                placeholder={isAz ? "Ad (EN)" : "Title (EN)"}
                value={form.title_en}
                onChange={handleChange}
              />
              <input
                name="title_az"
                placeholder={isAz ? "Ad (AZ)" : "Title (AZ)"}
                value={form.title_az}
                onChange={handleChange}
              />
            </div>

            <div className="formrow">
              <input
                type="number"
                name="price"
                placeholder={isAz ? "Qiymət ($)" : "Price ($)"}
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
              />
              <input
                type="number"
                name="duration_days"
                placeholder={isAz ? "Müddət (gün)" : "Duration (days)"}
                min="0"
                value={form.duration_days}
                onChange={handleChange}
              />
            </div>

            <div className="formrow">
              <input
                name="destination_en"
                placeholder={isAz ? "Məkan (EN)" : "Destination (EN)"}
                value={form.destination_en}
                onChange={handleChange}
              />
              <input
                name="destination_az"
                placeholder={isAz ? "Məkan (AZ)" : "Destination (AZ)"}
                value={form.destination_az}
                onChange={handleChange}
              />
            </div>

            <div className="formrow">
              <select
                name="activity_en"
                value={form.activity_en}
                onChange={handleChange}
              >
                {ACTIVITIES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <input
                name="activity_az"
                placeholder={isAz ? "Fəaliyyət (AZ)" : "Activity (AZ)"}
                value={form.activity_az}
                onChange={handleChange}
              />
            </div>

            <input
              name="image"
              placeholder={
                isAz ? "Şəkil linki (https://...)" : "Image URL (https://...)"
              }
              value={form.image}
              onChange={handleChange}
            />
            {form.image && (
              <img src={form.image} className="formpreview" alt="preview" />
            )}

            <textarea
              name="description_en"
              placeholder={isAz ? "Təsvir (EN)" : "Description (EN)"}
              rows={5}
              value={form.description_en}
              onChange={handleChange}
            />
            <textarea
              name="description_az"
              placeholder={isAz ? "Təsvir (AZ)" : "Description (AZ)"}
              rows={5}
              value={form.description_az}
              onChange={handleChange}
            />

            <div className="dashbtns">
              <button className="saveBtn" type="submit">
                {editingId !== null
                  ? isAz
                    ? "Yadda Saxla"
                    : "Save Changes"
                  : isAz
                  ? "Əlavə Et"
                  : "Add Tour"}
              </button>
              {editingId !== null && (
                <button
                  className="cancelBtn"
                  type="button"
                  onClick={handleCancel}
                >
                  {isAz ? "Ləğv Et" : "Cancel"}
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="dashsearch" data-aos="fade-up" data-aos-delay="60">
          <input
            type="text"
            placeholder={isAz ? "Tur axtar..." : "Search tour..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <IoIosSearch className="searchicon" />
        </div>

        <div className="dashtablewrap" data-aos="fade-up" data-aos-delay="100">
          <table className="dashtable">
            <thead>
              <tr>
                <th>ID</th>
                <th>{isAz ? "Şəkil" : "Image"}</th>
                <th>{isAz ? "Ad" : "Title"}</th>
                <th>{isAz ? "Məkan" : "Destination"}</th>
                <th>{isAz ? "Fəaliyyət" : "Activity"}</th>
                <th>{isAz ? "Gün" : "Days"}</th>
                <th>{isAz ? "Qiymət" : "Price"}</th>
                <th>{isAz ? "Əməliyyatlar" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product: ProductItem) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>
                    <img
                      src={product.image}
                      className="tableimg"
                      alt={product.title_en}
                    />
                  </td>
                  <td>
                    {isAz
                      ? product.title_az || product.title_en
                      : product.title_en}
                  </td>
                  <td>
                    {isAz
                      ? product.destination_az || product.destination_en
                      : product.destination_en}
                  </td>
                  <td>
                    {isAz
                      ? product.activity_az || product.activity_en
                      : product.activity_en}
                  </td>
                  <td>{product.duration_days}</td>
                  <td>${product.price}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        type="button"
                        className="editBtn"
                        onClick={() => handleEdit(product)}
                      >
                        {isAz ? "Redaktə" : "Edit"}
                      </button>
                      <button
                        type="button"
                        className="deleteBtn"
                        aria-label={isAz ? "Sil" : "Delete"}
                        onClick={() => handleDelete(product)}
                      >
                        <MdDelete fontSize={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <p className="dashmsg">
              {isAz ? "Tur tapılmadı." : "No tours found."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}