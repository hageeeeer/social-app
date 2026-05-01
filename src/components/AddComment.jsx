import { Button } from "@heroui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { formateDate } from "./../utilites/formattedDate";
import { toast } from "react-toastify";

export default function AddComment({ id}) {
  const { handleSubmit, register, reset } = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
  });

  const queryClient = useQueryClient()
  const {isPending,data,mutate:addcommentmutate} = useMutation({
    mutationFn: addComment,
    onSuccess:()=>{
      toast.success(data?.data?.message)
      queryClient.invalidateQueries({queryKey:['comments',id]})  
    },
    onError:()=>{
      toast.error('some error')
    },
    onSettled:()=>{
      reset()
    }
  });

  function addComment(formData) {
    console.log(formData);
    
    return axios.post(
      `https://route-posts.routemisr.com/posts/${id}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
  }

  console.log(data);
  

  async function handleAddComment(data) {
    
    const formData = new FormData();
    if (data.content) 
      formData.append("content", data.content);
    if(data.image[0])
      formData.append("image", data.image[0]);
  
    addcommentmutate(formData)
  }

  return (
   <div>
  <form className="w-full" onSubmit={handleSubmit(handleAddComment)}>
    <label htmlFor="comment" className="sr-only">Add comment</label>
    <div className="relative flex items-center">
      <input
        type="text"
        id="comment"
        className="rounded-2xl block w-full py-3 ps-9 pe-36 bg-neutral-secondary-medium border border-default-medium text-heading text-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
        placeholder="Add a comment..."
        {...register("content")}
      />

      {/* Paperclip icon - positioned inside input on the left */}
      <div className="absolute start-3 flex items-center">
        <input
          type="file"
          id="fileInput"
          className="hidden"
          {...register("image")}
        />
        <label
          htmlFor="fileInput"
          className="cursor-pointer text-body hover:text-heading transition-colors"
        >
          <i className="fa-solid fa-paperclip text-sm"></i>
        </label>
      </div>

      {/* Submit button - positioned inside input on the right */}
      <div className="absolute end-1.5">
        <Button
          type="submit"
          variant="solid"
          color="primary"
          className="text-white text-sm px-4 py-1.5"
        >
          {isPending ? (
            <i className="fa-solid fa-spinner fa-spin"></i>
          ) : (
            "Add comment"
          )}
        </Button>
      </div>
    </div>
  </form>
</div>
  );
}
