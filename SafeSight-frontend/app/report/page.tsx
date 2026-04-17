'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/navbar';
import Sidebar from '@/components/sidebar';
import { ImageUpload } from '@/components/image-upload';
import { ProtectedRoute } from '@/components/protected-route';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

function ReportFoundContent() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    location: '',
    dateTime: '',
    description: '',
  });
  const [images, setImages] = useState<File[]>([]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImagesSelected = (files: File[]) => {
    setImages(files);
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    if (!images[0]) throw new Error("No image selected");

    // 🔥 STEP 1: Upload image to backend (Cloudinary)
    const uploadData = new FormData();
    uploadData.append("image", images[0]);

    const uploadRes = await fetch("http://localhost:5000/api/upload", {
      method: "POST",
      body: uploadData,
    });

    const uploadResult = await uploadRes.json();

    console.log("UPLOAD RESULT:", uploadResult); // ✅ ADD THIS


    const imageUrl = uploadResult.imageUrl || uploadResult.url;
    if (!imageUrl) {
  throw new Error("Image URL not received from upload API");
}

    
    // 🔥 STEP 2: Send URL to matching API
    const res = await fetch("http://localhost:5000/api/found", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  image: imageUrl,
  location: formData.location,
  dateTime: formData.dateTime, // ✅ ADD THIS
  description: formData.description,
}),
    });

    const data = await res.json();

    console.log("MATCH RESULTS:", data);

    alert("AI Match Completed!");

    router.push(
  `/match-results?matches=${encodeURIComponent(
    JSON.stringify(data.matches)
  )}`
);

  } catch (err) {
    console.error("Error:", err);
    alert("Something went wrong");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <div className="max-w-3xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Report Found Person</h1>
              <p className="text-muted-foreground">
                Help reunite families. Report a person you believe may be missing.
              </p>
            </div>

            {/* Info Alert */}
            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-8">
              <p className="text-sm text-foreground">
                <span className="font-semibold">Our AI will automatically match</span> the photos you upload against all missing person reports in our database.
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-card rounded-xl border border-border p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Photo Upload Section - First */}
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-6">Upload Photo</h2>
                  <p className="text-muted-foreground text-sm mb-4">
                    Clear photos of the person&apos;s face are crucial for accurate AI matching.
                  </p>
                  <ImageUpload onImagesSelected={handleImagesSelected} multiple={false} />
                </div>

                {/* Location & Time Section */}
                <div className="border-t border-border pt-8">
                  <h2 className="text-lg font-semibold text-foreground mb-6">Sighting Details</h2>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      placeholder="Where did you see this person?"
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Date & Time *
                    </label>
                    <input
                      type="datetime-local"
                      name="dateTime"
                      value={formData.dateTime}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Information
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Describe clothing, distinctive features, behavior, or any other details that might help identify this person"
                      rows={4}
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition resize-none"
                    />
                  </div>
                </div>

                {/* Submit Section */}
                <div className="border-t border-border pt-8 bg-secondary/50 -m-8 mt-0 p-8 rounded-b-xl">
                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={() => router.back()}
                      variant="outline"
                      className="flex-1"
                      disabled={isSubmitting}
                    >
                      Cancel
                    </Button>
                    <Button
  type="submit"
  disabled={isSubmitting || !formData.location || images.length === 0}
  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center gap-2"
>
  {isSubmitting ? (
    <>
      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
      Processing report...
    </>
  ) : (
    <>
      Submit Report <ArrowRight className="w-4 h-4" />
    </>
  )}
</Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    Our AI will analyze the photo and search for matches in our database
                  </p>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function ReportFound() {
  return (
    <ProtectedRoute>
      <ReportFoundContent />
    </ProtectedRoute>
  );
}
