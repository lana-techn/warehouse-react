import { Link } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { useFetchCategories } from "../../hooks/useCategories";
import React, { useState } from "react";
import UserProfileCard from "../../components/UserProfileCard";
import SkeletonCategoryCard from "../../components/SkeletonCategoryCard";

const CategoryList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  
  const { data: categoriesResponse, isPending, isError, error } = useFetchCategories(currentPage, pageSize);

  // Extract categories dan pagination dari response
  const categories = categoriesResponse?.data?.categories || [];
  const pagination = categoriesResponse?.data?.pagination; 

  if (isError)
    return (
      <p className="text-red-500">Error fetching categories: {error.message}</p>
    );

  return (
    <div id="main-container" className="flex flex-1">
      <Sidebar />
      <div id="Content" className="flex flex-col flex-1 p-6 pt-0">
        <div
          id="Top-Bar"
          className="flex items-center w-full gap-6 mt-[30px] mb-6"
        >
          <div className="flex items-center gap-6 h-[92px] bg-white w-full rounded-3xl p-[18px]">
            <div className="flex flex-col gap-[6px] w-full">
              <h1 className="font-bold text-2xl">Manage Categories</h1>
            </div>
            <div className="flex items-center flex-nowrap gap-3">
              <a href="#">
                <div className="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden">
                  <img
                    src="assets/images/icons/search-normal-black.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
              </a>
              <a href="#">
                <div className="flex size-14 rounded-full bg-monday-gray-background items-center justify-center overflow-hidden">
                  <img
                    src="assets/images/icons/notification-black.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
              </a>
              <div className="relative w-fit">
                <div className="flex size-14 rounded-full bg-monday-lime-green items-center justify-center overflow-hidden">
                  <img
                    src="assets/images/icons/crown-black-fill.svg"
                    className="size-6"
                    alt="icon"
                  />
                </div>
                <p className="absolute transform -translate-x-1/2 left-1/2 -bottom-2 rounded-[20px] py-1 px-2 bg-monday-black text-white w-fit font-extrabold text-[8px]">
                  PRO
                </p>
              </div>
            </div>
          </div>
          <UserProfileCard />
        </div>
        <main className="flex flex-col gap-6 flex-1">
          <section
            id="Products"
            className="flex flex-col gap-6 flex-1 rounded-3xl p-[18px] px-0 bg-white"
          >
            <div
              id="Header"
              className="flex items-center justify-between px-[18px]"
            >
              <div className="flex flex-col gap-[6px]">
                <p className="flex items-center gap-[6px]">
                  <img
                    src="assets/images/icons/note-2-black.svg"
                    className="size-6 flex shrink-0"
                    alt="icon"
                  />
                  <span className="font-semibold text-2xl">
                    {pagination?.total_records || categories.length || 0} Total Category
                  </span>
                </p>
                <p className="font-semibold text-lg text-monday-gray">
                  View and update your Category list here.
                </p>
              </div>
              <Link
                to="/categories/add"
                className="btn btn-primary font-semibold"
              >
                Add New
                <img
                  src="assets/images/icons/add-square-white.svg"
                  className="flex sixe-6 shrink-0"
                  alt="icon"
                />
              </Link>
            </div>
            <hr className="border-monday-border" />
            <div id="Product-List" className="flex flex-col px-4 gap-5 flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-xl">All Categories</p>
              </div>

              {/* Show skeleton or loading text only during first load */}
              {isPending ? (
                <div className="flex flex-col gap-4">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <SkeletonCategoryCard key={idx} />
                  ))}
                </div>
              ) : categories.length > 0 ? (
                <>
                  {/* {isFetching && (
                    <p className="text-center text-sm text-gray-400">
                      Loading page {currentPage}...
                    </p>
                  )} */}

                  <div className="flex flex-col gap-5">
                    {categories.map((category) => (
                      <React.Fragment key={category.id}>
                        <div className="card flex items-center justify-between gap-3">
                          <div className="flex w-full items-center gap-3">
                            <div className="flex size-16 rounded-full bg-monday-background items-center justify-center overflow-hidden">
                              <img
                                src={category.photo}
                                className="size-[30px] object-contain"
                                alt="icon"
                              />
                            </div>
                            <div className="flex flex-col gap-2 flex-1">
                              <p className="font-semibold text-xl w-[297px] truncate">
                                {category.name}
                              </p>
                              <p className="font-semibold text-lg text-monday-gray">
                                {category.tagline}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 w-full">
                            <img
                              src="assets/images/icons/bag-black.svg"
                              className="size-6 flex shrink-0"
                              alt="icon"
                            />
                            <p className="font-semibold text-lg text-nowrap">
                              {category.count_product} Products
                            </p>
                          </div>
                          <Link
                            to={`/categories/edit/${category.id}`}
                            className="btn btn-black min-w-[130px] font-semibold"
                          >
                            <img
                              src="assets/images/icons/edit-white.svg"
                              className="flex size-6 shrink-0"
                              alt="icon"
                            />
                            Edit
                          </Link>
                        </div>
                        <hr className="border-monday-border last:hidden" />
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Pagination controls */}
                  {pagination && pagination.total_pages > 1 && (
                    <div className="flex justify-center mt-6">
                      <div className="flex gap-2 flex-wrap">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          disabled={!pagination.has_prev}
                          className="px-4 py-2 border rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-white text-black border-gray-300 hover:bg-gray-100"
                        >
                          Previous
                        </button>
                        <span className="px-4 py-2 text-sm">
                          Page {pagination.current_page} of {pagination.total_pages}
                        </span>
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(pagination.total_pages, prev + 1))}
                          disabled={!pagination.has_next}
                          className="px-4 py-2 border rounded-md text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed bg-white text-black border-gray-300 hover:bg-gray-100"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div
                  id="Empty-State"
                  className="flex flex-col flex-1 items-center justify-center rounded-[20px] border-dashed border-2 border-monday-gray gap-6"
                >
                  <img
                    src="assets/images/icons/document-text-grey.svg"
                    className="size-[52px]"
                    alt="icon"
                  />
                  <p className="font-semibold text-monday-gray">
                    Oops, it looks like there's no data yet.
                  </p>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CategoryList;
